param(
    [string]$WebView2Sdk = (Join-Path $PSScriptRoot '..\..\..\..\t00-portico-bridge-fixture\sdk')
)

$ErrorActionPreference = 'Stop'
$project = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$sdk = (Resolve-Path -LiteralPath $WebView2Sdk).Path
[xml]$manifest = Get-Content -LiteralPath (Join-Path $sdk 'Microsoft.Web.WebView2.nuspec') -Raw
if ($manifest.package.metadata.version -ne '1.0.4370.26') { throw 'Use WebView2 SDK 1.0.4370.26.' }
$zig = (Get-Command zig).Source
if ((& $zig version) -ne '0.17.1') { throw 'Use Zig 0.17.1.' }

function Invoke-Checked($Program, [string[]]$Arguments) {
    & $Program @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Program failed (exit $LASTEXITCODE)." }
}

$stage = Join-Path ([IO.Path]::GetTempPath()) ('portico-release-' + [guid]::NewGuid())
$previousZigLib = $env:ZIG_LIB_DIR
$previousPkg = $env:ZIG_LOCAL_PKG_DIR
New-Item -ItemType Directory -Path $stage | Out-Null
Push-Location $project
try {
    # Apply Zig 0.17.1 compatibility fixes only to a private toolchain copy.
    $env:ZIG_LOCAL_PKG_DIR = Join-Path $project 'zig-pkg'
    Invoke-Checked $zig @('build', '--fetch=all', "-Dwebview2-sdk=$sdk")
    $package = 'myzql-0.0.0-XU5aADXNBQC6nnZbXda4_p9Li19m_MENYfDw7j1iChXy'
    $patch = Join-Path (Join-Path $env:ZIG_LOCAL_PKG_DIR $package) 'contrib\zig-std-tls-client-certificate-request.patch'
    $envInfo = & $zig env
    if ($LASTEXITCODE -ne 0) { throw 'Could not locate the Zig library.' }
    $zigExe = [regex]::Match(($envInfo -join "`n"), '\.zig_exe = "((?:[^"\\]|\\.)*)"').Groups[1].Value
    if (-not $zigExe) { throw 'Could not locate the Zig executable.' }
    $zigHome = Split-Path ('"' + $zigExe + '"' | ConvertFrom-Json) -Parent
    Copy-Item -LiteralPath (Join-Path $zigHome 'lib') -Destination $stage -Recurse
    $tlsClient = Join-Path $stage 'lib\std\crypto\tls\Client.zig'
    # Git for Windows accepts the patch on either LF or CRLF toolchain copies.
    Invoke-Checked 'git' @('-C', $stage, 'apply', '--ignore-space-change', $patch)
    if (-not (Select-String -LiteralPath $tlsClient -Pattern 'var client_auth_requested = false;' -SimpleMatch -Quiet)) {
        throw 'The staged Zig TLS library was not patched.'
    }
    # Windows reports a protected or exclusively held TCP address as
    # STATUS_ACCESS_DENIED. Preserve that distinction from a sharing violation.
    $threaded = Join-Path $stage 'lib\std\Io\Threaded.zig'
    $source = [IO.File]::ReadAllText($threaded)
    $bind = [regex]::new('(?m)(^fn bindSocketIpAfd\([^\r\n]*\r?\n(?:(?!^\})[^\r\n]*\r?\n)*?^        \.SHARING_VIOLATION => return error\.AddressInUse,)(\r?\n)(        else => \|status\| return windows\.unexpectedStatus\(status\),)')
    if ($bind.Matches($source).Count -ne 1) { throw 'Could not locate the Windows TCP bind status mapping in Zig 0.17.1.' }
    [IO.File]::WriteAllText($threaded, $bind.Replace($source, '${1}${2}        .ACCESS_DENIED => return error.AccessDenied,${2}${3}', 1))
    $env:ZIG_LIB_DIR = Join-Path $stage 'lib'

    Invoke-Checked 'pnpm' @('--dir', 'frontend', 'install', '--frozen-lockfile')
    Invoke-Checked 'pnpm' @('--dir', 'frontend', 'run', 'build')
    $install = Join-Path $stage 'install'
    Invoke-Checked $zig @('build', '-Dtarget=x86_64-windows-gnu', '-Doptimize=ReleaseSafe', "-Dwebview2-sdk=$sdk", '--prefix', $install)

    $dist = Join-Path $project 'dist'
    New-Item -ItemType Directory -Force -Path $dist | Out-Null
    $files = @('workbench-desktop.exe', 'WebView2Loader.dll', 'WebView2-LICENSE.txt')
    $zip = 'workbench-desktop-windows-x64.zip'
    $obsolete = @('personal-workbench.exe', 'personal-workbench-windows-x64.zip')
    $bin = Join-Path $install 'bin'
    $inputs = @($files | ForEach-Object { Join-Path $bin $_ })
    $guide = 'README-setup.txt'
    $guideSource = Join-Path $project 'docs\README-setup.md'
    $packageData = Join-Path $stage 'data'
    New-Item -ItemType Directory -Path $packageData | Out-Null
    Copy-Item -LiteralPath $guideSource -Destination (Join-Path $packageData $guide)
    Compress-Archive -LiteralPath ($inputs + $packageData) -DestinationPath (Join-Path $stage $zip)
    $locks = @()
    try {
        foreach ($name in ($files + $zip + $obsolete)) {
            $dest = Join-Path $dist $name
            if (Test-Path -LiteralPath $dest) {
                $locks += [IO.File]::Open($dest, 'Open', 'ReadWrite', 'None')
            }
        }
    } catch {
        throw 'Close Personal Workbench and retry; a release file is locked or not writable.'
    } finally {
        foreach ($lock in $locks) { $lock.Dispose() }
    }
    try {
        foreach ($name in $files) {
            Copy-Item -LiteralPath (Join-Path $bin $name) -Destination (Join-Path $dist $name) -Force
        }
        $distData = Join-Path $dist 'data'
        New-Item -ItemType Directory -Force -Path $distData | Out-Null
        Copy-Item -LiteralPath $guideSource -Destination (Join-Path $distData $guide) -Force
        Copy-Item -LiteralPath (Join-Path $stage $zip) -Destination (Join-Path $dist $zip) -Force
        foreach ($name in $obsolete) {
            $dest = Join-Path $dist $name
            if (Test-Path -LiteralPath $dest -PathType Leaf) { Remove-Item -LiteralPath $dest }
        }
    } catch {
        throw "Could not update program files. Close Personal Workbench and retry. $($_.Exception.Message)"
    }
    Write-Host "Release files installed in $dist"
} finally {
    Pop-Location
    $env:ZIG_LIB_DIR = $previousZigLib
    $env:ZIG_LOCAL_PKG_DIR = $previousPkg
    Remove-Item -LiteralPath $stage -Recurse -Force
}
