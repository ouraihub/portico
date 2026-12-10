param(
    [Parameter(Mandatory=$true)][string]$Executable,
    [Parameter(Mandatory=$true)][string]$Sdk,
    [switch]$ShellOnly,
    [string]$DevExecutable,
    [switch]$InteractiveTray,
    [switch]$InteractiveNotification,
    [switch]$ExternalLink,
    [switch]$LifecycleOnly
)
$ErrorActionPreference = 'Stop'
if (($InteractiveTray -or $InteractiveNotification -or $ExternalLink) -and -not $ShellOnly) { throw 'Shell options require -ShellOnly' }
if (($InteractiveTray -and ($InteractiveNotification -or $ExternalLink)) -or ($InteractiveNotification -and $ExternalLink)) { throw 'Run each interactive shell flow separately' }
Add-Type -AssemblyName UIAutomationClient,UIAutomationTypes
Add-Type -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;

public static class DesktopSmokeWindows {
    private delegate bool Visitor(IntPtr window, IntPtr state);
    [DllImport("user32.dll")] private static extern bool EnumWindows(Visitor visit, IntPtr state);
    [DllImport("user32.dll")] private static extern bool IsWindowVisible(IntPtr window);
    [DllImport("user32.dll")] private static extern int GetWindowTextLengthW(IntPtr window);
    [DllImport("user32.dll")] private static extern uint GetWindowThreadProcessId(IntPtr window, out uint pid);
    [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr window);
    [DllImport("user32.dll")] public static extern bool IsZoomed(IntPtr window);
    [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr window, int command);
    [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] public static extern uint GetClipboardSequenceNumber();
    [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr window, IntPtr processId);
    [DllImport("user32.dll")] public static extern bool PostMessageW(IntPtr window, uint msg, IntPtr wp, IntPtr lp);
    [DllImport("user32.dll", CharSet=CharSet.Unicode, ExactSpelling=true)] public static extern IntPtr SendMessageW(IntPtr window, uint msg, IntPtr wp, string text);
    [DllImport("user32.dll")] private static extern void keybd_event(byte key, byte scan, uint flags, UIntPtr extra);
    public static void SendSampleHotkey() {
        foreach (byte key in new byte[] { 0x11, 0x12, 0x79 }) keybd_event(key, 0, 0, UIntPtr.Zero);
        foreach (byte key in new byte[] { 0x79, 0x12, 0x11 }) keybd_event(key, 0, 2, UIntPtr.Zero);
    }
    public static void SelectMenuCommand(byte key) {
        keybd_event(key, 0, 0, UIntPtr.Zero);
        keybd_event(key, 0, 2, UIntPtr.Zero);
    }
    [DllImport("user32.dll")] private static extern bool SetCursorPos(int x, int y);
    [DllImport("user32.dll")] private static extern void mouse_event(uint flags, uint x, uint y, uint data, UIntPtr extra);
    public static void Click(int x, int y, bool right) {
        if (!SetCursorPos(x, y)) throw new InvalidOperationException("Cannot move cursor to shell control");
        mouse_event(right ? 0x0008u : 0x0002u, 0, 0, 0, UIntPtr.Zero);
        mouse_event(right ? 0x0010u : 0x0004u, 0, 0, 0, UIntPtr.Zero);
    }
    [DllImport("user32.dll")] private static extern bool RegisterHotKey(IntPtr window, int id, uint modifiers, uint key);
    [DllImport("user32.dll")] private static extern bool UnregisterHotKey(IntPtr window, int id);
    public static bool SampleHotkeyReleased() {
        if (!RegisterHotKey(IntPtr.Zero, 1, 3, 0x79)) return false;
        return UnregisterHotKey(IntPtr.Zero, 1);
    }
    [StructLayout(LayoutKind.Sequential)]
    private struct NotifyIconIdentifier {
        public uint size;
        public IntPtr owner;
        public uint id;
        public Guid guid;
    }
    [StructLayout(LayoutKind.Sequential)]
    private struct Rect { public int left, top, right, bottom; }
    [DllImport("shell32.dll")] private static extern int Shell_NotifyIconGetRect(ref NotifyIconIdentifier icon, out Rect rect);
    [DllImport("user32.dll", CharSet=CharSet.Unicode)] private static extern int GetClassName(IntPtr window, System.Text.StringBuilder name, int capacity);
    [StructLayout(LayoutKind.Sequential)]
    private struct Point { public int x, y; }
    [DllImport("user32.dll")] private static extern IntPtr WindowFromPoint(Point point);
    [DllImport("user32.dll")] private static extern IntPtr GetAncestor(IntPtr window, uint flags);
    public static bool HitsWindow(int x, int y, IntPtr window) {
        return GetAncestor(WindowFromPoint(new Point { x = x, y = y }), 2) == window;
    }
    public static string ClassAt(int x, int y) {
        var name = new System.Text.StringBuilder(128);
        GetClassName(WindowFromPoint(new Point { x = x, y = y }), name, name.Capacity);
        return name.ToString();
    }
    public static IntPtr FindShellWindow(int processId) {
        IntPtr result = IntPtr.Zero;
        EnumWindows((window, state) => {
            uint pid;
            GetWindowThreadProcessId(window, out pid);
            if (pid != processId) return true;
            var name = new System.Text.StringBuilder(128);
            GetClassName(window, name, name.Capacity);
            if (!name.ToString().StartsWith("Portico.ShellEvents.", StringComparison.Ordinal)) return true;
            result = window;
            return false;
        }, IntPtr.Zero);
        return result;
    }

    public static int[] TrayIconCenter(int processId) {
        var owner = FindShellWindow(processId);
        if (owner == IntPtr.Zero) return null;
        var icon = new NotifyIconIdentifier { size = (uint)Marshal.SizeOf(typeof(NotifyIconIdentifier)), owner = owner, id = 1 };
        Rect rect;
        if (Shell_NotifyIconGetRect(ref icon, out rect) < 0 || rect.left >= rect.right || rect.top >= rect.bottom) return null;
        return new int[] { rect.left + (rect.right - rect.left) / 2, rect.top + (rect.bottom - rect.top) / 2 };
    }

    public static long[] VisibleTitled(int processId) {
        var result = new List<long>();
        EnumWindows((window, state) => {
            uint pid;
            GetWindowThreadProcessId(window, out pid);
            if (pid == processId && IsWindowVisible(window) && GetWindowTextLengthW(window) > 0)
                result.Add(window.ToInt64());
            return true;
        }, IntPtr.Zero);
        result.Sort();
        return result.ToArray();
    }
}
'@
$include = Join-Path (Resolve-Path $Sdk).Path 'build/native/include'
$compat = Join-Path $PSScriptRoot '../../../pkg/desktop/src/host/windows'
$exe = (Resolve-Path $Executable).Path
$scratch = Join-Path ([IO.Path]::GetTempPath()) ('portico-webview-' + [Guid]::NewGuid().ToString('N'))
$oldAppId = $env:PORTICO_TEST_APP_ID
$oldObserver = $env:PORTICO_TEST_OBSERVER_PORT
$observer = $null
$env:PORTICO_TEST_APP_ID = Split-Path $scratch -Leaf
$appData = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) $env:PORTICO_TEST_APP_ID
New-Item -ItemType Directory $scratch | Out-Null

function Assert-Closed([int]$Port) {
    $tcp = New-Object Net.Sockets.TcpClient
    try {
        $tcp.Connect('127.0.0.1', $Port)
        throw 'Loopback listener remained open after exit'
    } catch [Net.Sockets.SocketException] {
        if ($_.Exception.SocketErrorCode -ne 'ConnectionRefused') { throw }
    } finally { $tcp.Dispose() }
}

function Assert-HttpStatus([int]$Port, [string]$Path, [int]$Expected, [hashtable]$Headers) {
    try {
        $response = Invoke-WebRequest -UseBasicParsing -Uri "http://127.0.0.1:$Port$Path" `
            -Headers $Headers -TimeoutSec 3
        $status = [int]$response.StatusCode
    } catch [Net.WebException] {
        if (-not $_.Exception.Response) { throw }
        $status = [int]$_.Exception.Response.StatusCode
        $_.Exception.Response.Dispose()
    }
    if ($status -ne $Expected) { throw "Unexpected HTTP status $status for $Path (expected $Expected)" }
}

function Find-InWindow([IntPtr]$Handle, [string]$Text) {
    $root = [Windows.Automation.AutomationElement]::FromHandle($Handle)
    $q = New-Object Windows.Automation.PropertyCondition `
        ([Windows.Automation.AutomationElement]::NameProperty),$Text
    return $root.FindFirst([Windows.Automation.TreeScope]::Descendants,$q)
}
function Owned-TopLevelHandles([int]$ProcessId) {
    return [DesktopSmokeWindows]::VisibleTitled($ProcessId)
}

function Assert-ObserverQuiet([string]$Context) {
    if (-not $observer) { return }
    while ($observer.Pending()) {
        $peer = $observer.AcceptTcpClient()
        try {
            # Chromium can speculatively connect before the navigation callback.
            # Any payload, even an incomplete HTTP request, fails isolation.
            $socket = $peer.Client
            if ($socket.Poll(500000, [Net.Sockets.SelectMode]::SelectRead) -and
                $socket.Available -gt 0) {
                throw "Observer received request bytes: $Context"
            }
        } finally { $peer.Dispose() }
        $script:emptyObserverConnections++
    }
}

function Invoke-NegativeCheck([IntPtr]$Handle, [string]$ButtonText, [string]$StatusText,
    [System.Diagnostics.Process]$Process, [string[]]$Windows) {
    $button = Find-InWindow $Handle $ButtonText
    if (-not $button) { throw "Probe control missing: $ButtonText" }
    $button.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
    $limit = [DateTime]::UtcNow.AddSeconds(5)
    do {
        $Process.Refresh()
        if ($Process.HasExited) { throw "Probe exited during $ButtonText" }
        $status = Find-InWindow $Handle $StatusText
        if ($status) { break }
        Start-Sleep -Milliseconds 50
    } while ([DateTime]::UtcNow -lt $limit)
    if (-not $status) { throw "Probe status missing: $StatusText" }
    Assert-ObserverQuiet $ButtonText
    $current = @(Owned-TopLevelHandles $Process.Id)
    if (($current -join ',') -ne ($Windows -join ',')) {
        throw "Visible titled windows changed during ${ButtonText}: $Windows -> $current"
    }
}


function Observe([string]$Path, [string]$Text, [bool]$Missing, [string]$Mode = '', [bool]$CloseInFlight = $false) {
    $log = Join-Path $scratch 'stderr.log'
    $start = @{FilePath=$Path; PassThru=$true; RedirectStandardError=$log}
    if ($Mode) { $start.ArgumentList = $Mode }
    $p = Start-Process @start
    try {
        $null = $p.Handle
        if ($Missing) {
            if (-not $p.WaitForExit(8000) -or $p.ExitCode -ne 1 -or
                (Get-Content $log -Raw) -notmatch '^runtime_missing:' -or
                (Test-Path $appData)) {
                throw 'Runtime missing did not fail before profile creation'
            }
            'runtime_missing: exit=1 profile_created=false (injected discovery HRESULT)'
            return
        }
        $limit = [DateTime]::UtcNow.AddSeconds(20)
        $match = $null
        do {
            $p.Refresh()
            if ($p.HasExited) { throw "Early exit $($p.ExitCode): $(Get-Content $log -Raw)" }
            $hwnd = $p.MainWindowHandle
            if ($hwnd -ne [IntPtr]::Zero) {
                $match = Find-InWindow $hwnd $Text
                if ($match) { break }
            }
            Start-Sleep -Milliseconds 100
        } while ([DateTime]::UtcNow -lt $limit)
        if (-not $match) { throw 'WebView2 document content not observed' }
        $port = 0
        if ($Mode -ne '--static') {
            $capabilityText = if ($Mode -eq '--deny-native') { 'Clipboard: denied; dialogs: denied; paths: none' } else { 'Clipboard: available; dialogs: denied; paths: app_data,cache,logs' }
            if (-not (Find-InWindow $hwnd $capabilityText)) { throw 'Unexpected desktop capability snapshot' }
            if ($Mode -eq '--deny-native') {
                Invoke-Button $hwnd 'Open file'
                Wait-Condition { Find-InWindow $hwnd 'dialog.openFile: permission_denied' } 'dialog permission denied'
            }
            if ((Get-Content $log -Raw) -notmatch '(?m)^listening_port=(\d+)\s*$') {
                throw 'No bound port reported'
            }
            $port = [int]$Matches[1]
            foreach ($path in @('/api', '/api/health', '/api/missing')) {
                Assert-HttpStatus $port $path 401 @{}
            }
            Assert-HttpStatus $port '/api/health' 401 @{'X-Portico-Desktop-Token'=('0' * 64)}
            Assert-HttpStatus $port '/api/health' 403 @{Origin='http://127.0.0.1:1'}
            Assert-HttpStatus $port '/' 403 @{Host='localhost'}
            'direct_api_rejected=true'
            if ($Mode -eq '--transport-probe' -and -not $CloseInFlight) {
                $windows = @(Owned-TopLevelHandles $p.Id)
                if ($windows -notcontains $hwnd.ToInt64()) { throw 'Main window absent from snapshot' }
                Invoke-NegativeCheck $hwnd 'Check stale document' 'Stale document check sent.' $p $windows
                Invoke-NegativeCheck $hwnd 'Check unknown operation' 'Unknown operation rejected.' $p $windows
                Invoke-NegativeCheck $hwnd 'Check invalid parameters' 'Invalid parameters rejected.' $p $windows
                Invoke-NegativeCheck $hwnd 'Check external navigation' 'External navigation check sent.' $p $windows
                Invoke-NegativeCheck $hwnd 'Check new window' 'New window check sent.' $p $windows
                Invoke-NegativeCheck $hwnd 'Check CSP' 'CSP blocked script, connection and frame.' $p $windows
                'negative_probes=stale/unknown/navigation/popup/CSP; no_request_bytes=true; windows_unchanged=true'
                if (-not (Find-InWindow $hwnd $Text)) { throw 'Page content did not persist after negative probes' }
                $button = Find-InWindow $hwnd 'Check redirect isolation'
                if (-not $button) { throw 'Redirect probe control missing' }
                $button.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
                $probeLimit = [DateTime]::UtcNow.AddSeconds(8)
                do {
                    $stopped = Find-InWindow $hwnd 'Redirect response stopped.'
                    if ($stopped) { break }
                    Start-Sleep -Milliseconds 50
                } while ([DateTime]::UtcNow -lt $probeLimit)
                if (-not $stopped) { throw 'Protected endpoint did not return 303 to the host' }
                Assert-ObserverQuiet 'protected redirect'

                $slow = Find-InWindow $hwnd 'Start slow read'
                if (-not $slow) { throw 'Slow read control missing' }
                $slow.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
                $enteredLimit = [DateTime]::UtcNow.AddSeconds(3)
                while ((Get-Content $log -Raw) -notmatch '(?m)^slow_entered\r?$') {
                    if ([DateTime]::UtcNow -ge $enteredLimit) { throw 'Slow read did not reach handler' }
                    Start-Sleep -Milliseconds 50
                }
                $refresh = Find-InWindow $hwnd 'Refresh page'
                $refresh.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
                $grantLimit = [DateTime]::UtcNow.AddSeconds(4)
                do {
                    $newGrant = (Find-InWindow $hwnd 'Document grant ready.') -and
                        (Find-InWindow $hwnd 'Checking local service...')
                    if ($newGrant) { break }
                    Start-Sleep -Milliseconds 50
                } while ([DateTime]::UtcNow -lt $grantLimit)
                if (-not $newGrant) { throw 'Reload did not issue a fresh document grant' }
                $release = Invoke-WebRequest -UseBasicParsing -Method Post `
                    -Uri "http://127.0.0.1:$port/probe/release" -TimeoutSec 3
                if ($release.StatusCode -ne 200) { throw 'Slow response was not released' }
                $readyLimit = [DateTime]::UtcNow.AddSeconds(5)
                do {
                    $newReady = Find-InWindow $hwnd 'Local Portico API is ready after reload.'
                    if ($newReady) { break }
                    Start-Sleep -Milliseconds 50
                } while ([DateTime]::UtcNow -lt $readyLimit)
                if (-not $newReady) { throw 'Fresh document could not complete its own requests' }
            }
            if ($Mode -eq '--deep-link') {
                $button = Find-InWindow $hwnd 'Refresh page'
                if (-not $button) { throw 'Refresh button not found' }
                $button.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
                $refreshLimit = [DateTime]::UtcNow.AddSeconds(10)
                do {
                    $refreshed = Find-InWindow $hwnd 'Desktop deep link reloaded.'
                    if ($refreshed) { break }
                    Start-Sleep -Milliseconds 100
                } while ([DateTime]::UtcNow -lt $refreshLimit)
                if (-not $refreshed) { throw 'Deep link did not reload' }
                'deep_link_refresh=ok'
            }
        }
        if ($Mode -eq '--deny-native') {
            $windows = @(Owned-TopLevelHandles $p.Id)
            $clipboardSequence = [DesktopSmokeWindows]::GetClipboardSequenceNumber()
            Invoke-NegativeCheck $hwnd 'Copy sample text' 'clipboard.write: permission_denied' $p $windows
            Invoke-NegativeCheck $hwnd 'Minimize window' 'window.minimize: permission_denied' $p $windows
            if ([DesktopSmokeWindows]::IsIconic($hwnd) -or
                [DesktopSmokeWindows]::GetClipboardSequenceNumber() -ne $clipboardSequence) {
                throw 'Denied native action changed system state'
            }
            'native_permissions=denied_without_side_effects'
        }
        $bridgeClose = -not $Mode
        if ($bridgeClose) {
            foreach ($dir in @('webview2', 'cache', 'logs')) {
                if (-not (Test-Path (Join-Path $appData $dir) -PathType Container)) { throw "Missing $dir" }
                $probe = Join-Path (Join-Path $appData $dir) 'write-probe'
                Set-Content -LiteralPath $probe -Value 'test'
                Remove-Item -LiteralPath $probe
            }
            Invoke-Button $hwnd 'Toggle maximize'
            Wait-Condition { [DesktopSmokeWindows]::IsZoomed($hwnd) } 'maximize'
            Invoke-Button $hwnd 'Toggle maximize'
            Wait-Condition { -not [DesktopSmokeWindows]::IsZoomed($hwnd) } 'restore'
            Invoke-Button $hwnd 'Minimize window'
            Wait-Condition { [DesktopSmokeWindows]::IsIconic($hwnd) } 'minimize'
            $null = [DesktopSmokeWindows]::ShowWindow($hwnd, 9)
            Wait-Condition { Find-InWindow $hwnd 'Copy sample text' } 'restore after minimize'
            Invoke-Button $hwnd 'Copy sample text'
            $expected = 'Portico Desktop ' + [char]0x2014 + ' ' + [char]0x793A + [char]0x4F8B
            Wait-Condition { (Get-Clipboard -Raw) -ceq $expected } 'clipboard Unicode contents'
            Invoke-Button $hwnd 'Close window'
            'native_actions=maximize/restore/minimize/clipboard/close; appdata_writable=true'
        }
        if ($CloseInFlight) {
            $slow = Find-InWindow $hwnd 'Start slow read'
            $slow.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
            $limit = [DateTime]::UtcNow.AddSeconds(3)
            while ((Get-Content $log -Raw) -notmatch '(?m)^slow_entered\r?$') {
                if ([DateTime]::UtcNow -ge $limit) { throw 'Slow read did not reach handler before close' }
                Start-Sleep -Milliseconds 50
            }
            if (-not $p.CloseMainWindow()) { throw 'Unable to close with pending request' }
            $limit = [DateTime]::UtcNow.AddSeconds(3)
            while ((Get-Content $log -Raw) -notmatch '(?m)^bridge_closing_in_flight\r?$') {
                if ([DateTime]::UtcNow -ge $limit) { throw 'Bridge did not invalidate the pending request' }
                Start-Sleep -Milliseconds 50
            }
            $null = Invoke-WebRequest -UseBasicParsing -Method Post `
                -Uri "http://127.0.0.1:$port/probe/release" -TimeoutSec 3
        }
        if ((-not $bridgeClose -and -not $CloseInFlight -and -not $p.CloseMainWindow()) -or
            -not $p.WaitForExit(10000) -or $p.ExitCode -ne 0) {
            throw "WebView2 close failed: $($p.ExitCode)"
        }
        if ($port) { Assert-Closed $port; 'loopback_health=ok listener_released=true' }
        if ($Mode -eq '--transport-probe') { Assert-ObserverQuiet 'process exit' }
        if ($CloseInFlight) {
            if ((Get-Content $log -Raw) -notmatch '(?m)^bridge_closing_jobs_dropped=1\r?$') {
                throw 'Expected the in-flight request to be discarded after close'
            }
            'bridge_close_in_flight=ok'
        } elseif ($Mode -eq '--transport-probe') {
            $detail = Get-Content $log -Raw
            if ($detail -notmatch '(?m)^handler_counts=2/2/1\r?$') {
                throw 'Unexpected protected handler counts'
            }
            if ($detail -notmatch '(?m)^bridge_rejected\(stale/unknown/navigation/popup\)=1/1/1/1\r?$') {
                throw "Unexpected rejected bridge counts: $detail"
            }
            if ($detail -notmatch '(?m)^bridge_successful_stale_jobs_dropped=1\r?$') {
                throw 'Expected one completed stale reply to be dropped'
            }
            'handler_counts=2/2/1; bridge_rejected=1/1/1/1; stale_reply_dropped=1; protected_redirect_requests=0; forwarded_private_headers=0'
            "observer_empty_connections=$script:emptyObserverConnections"
        }
        Get-Content $log
        "rendered=$Text; close_exit=0"
    } finally {
        if (-not $p.HasExited) { $p.Kill(); $p.WaitForExit() }
        $p.Dispose()
    }
}

function Assert-StartupExit([int]$ExitCode, [string]$Marker) {
    $log = Join-Path $scratch 'startup-exit.log'
    $child = Start-Process (Join-Path $negative ([IO.Path]::GetFileName($exe))) `
        -PassThru -RedirectStandardError $log
    try {
        $null = $child.Handle
        if (-not $child.WaitForExit(8000) -or $child.ExitCode -ne $ExitCode) {
            throw "Unexpected startup exit: $(Get-Content $log -Raw)"
        }
        $detail = Get-Content $log -Raw
        if ($detail -notmatch '(?m)^listening_port=(\d+)\r?$') { throw 'No bound port reported' }
        $port = [int]$Matches[1]
        if (-not $detail.Contains($Marker)) { throw "Missing $Marker in startup output" }
        Assert-Closed $port
    } finally {
        if (-not $child.HasExited) { $child.Kill(); $child.WaitForExit() }
        $child.Dispose()
    }
}

function Invoke-Button([IntPtr]$Handle, [string]$Text) {
    $button = Find-InWindow $Handle $Text
    if (-not $button) { throw "Missing control: $Text" }
    $button.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
}

function Wait-Condition([scriptblock]$Check, [string]$Name, [int]$Seconds = 5) {
    $limit = [DateTime]::UtcNow.AddSeconds($Seconds)
    do {
        if (& $Check) { return }
        Start-Sleep -Milliseconds 50
    } while ([DateTime]::UtcNow -lt $limit)
    throw "Timed out waiting for $Name"
}

function Assert-DevTransport {
    $app = $null
    $vite = $null
    $fixture = $null
    $oldVite = $env:PORTICO_DEV_VITE_PORT
    $oldFixture = $env:PORTICO_DEV_FIXTURE_PORT
    try {
        $devExe = (Resolve-Path $DevExecutable).Path
        $start = [Diagnostics.ProcessStartInfo]::new($devExe, '--dev-fixture')
        $start.UseShellExecute = $false
        $start.RedirectStandardInput = $true
        $start.RedirectStandardError = $true
        $fixture = [Diagnostics.Process]::Start($start)
        $ready = $fixture.StandardError.ReadLineAsync()
        if (-not $ready.Wait(5000) -or $ready.Result -notmatch '^fixture_port=(\d+)$') {
            throw "Fixture did not report a bound port: $($ready.Status)"
        }
        $fixturePort = [int]$Matches[1]
        $env:PORTICO_DEV_FIXTURE_PORT = "$fixturePort"
        $frontend = (Resolve-Path (Join-Path $PSScriptRoot '../../../examples/desktop/frontend')).Path
        $vite = Start-Process node -WorkingDirectory $frontend -ArgumentList 'node_modules/vite/bin/vite.js', '--port', '0' `
            -PassThru -RedirectStandardError (Join-Path $scratch 'vite-error.log') -RedirectStandardOutput (Join-Path $scratch 'vite.log')
        Wait-Condition {
            if ($vite.HasExited) { throw "Vite exited: $(Get-Content (Join-Path $scratch 'vite-error.log') -Raw)" }
            (Get-Content (Join-Path $scratch 'vite.log') -Raw) -match '127\.0\.0\.1:\d+/'
        } 'Vite listening on loopback'
        $vitePort = [int]([regex]::Match((Get-Content (Join-Path $scratch 'vite.log') -Raw), '127\.0\.0\.1:(\d+)/').Groups[1].Value)
        $env:PORTICO_DEV_VITE_PORT = "$vitePort"
        $fixture.StandardInput.WriteLine("$vitePort")
        $fixture.StandardInput.Flush()
        $ready = $fixture.StandardError.ReadLineAsync()
        if (-not $ready.Wait(5000) -or $ready.Result -ne 'fixture_ready') { throw 'Fixture did not start' }
        $origin = "http://127.0.0.1:$vitePort"
        $headers = @{Origin=$origin}
        $read = Invoke-RestMethod -Uri "$origin/api/health" -TimeoutSec 5
        $write = Invoke-RestMethod -Uri "$origin/api/health" -Method Post -Headers $headers `
            -ContentType 'application/json' -Body '{"value":7}' -TimeoutSec 5
        if ($read.status -ne 'ok' -or $write.status -ne 'ok') { throw 'Unexpected fixture health DTO' }
        Assert-HttpStatus $vitePort '/bridge.js' 404 @{}
        Assert-HttpStatus $vitePort '/api/missing' 404 @{}
        $devLog = Join-Path $scratch 'dev.log'
        $app = Start-Process $devExe -ArgumentList '--dev-frontend' -PassThru -RedirectStandardError $devLog
        $null = $app.Handle
        Wait-Condition {
            $app.Refresh()
            if ($app.HasExited) { throw "Development shell exited: $(Get-Content $devLog -Raw)" }
            $app.MainWindowHandle -ne [IntPtr]::Zero -and
                (Find-InWindow $app.MainWindowHandle 'Vite fixture API is ready; native bridge is disabled.')
        } 'WebView Vite GET and POST without bridge' 20
        Assert-HttpStatus $fixturePort '/' 403 @{}
        Assert-HttpStatus $fixturePort '/api/health' 403 @{'X-Portico-Desktop-Token'='fixture-sentinel'}
        Assert-HttpStatus $fixturePort '/api/health' 403 @{Origin='http://127.0.0.1:1'}
        if (-not $app.CloseMainWindow() -or -not $app.WaitForExit(10000) -or $app.ExitCode -ne 0) { throw 'Development shell failed to close' }
        $fixture.StandardInput.Close()
        if (-not $fixture.WaitForExit(5000) -or $fixture.ExitCode -ne 0) { throw 'Development fixture failed to close' }
        Assert-Closed $fixturePort
        Observe $exe 'Local Portico API is ready.' $false '--deny-native'
        'dev_transport=Vite_GET_and_POST; bridge_disabled=true; fixture_released=true; release_ignored_dev_ports=true'
    } catch {
        if ($app -and -not $app.HasExited -and $app.MainWindowHandle -ne [IntPtr]::Zero) {
            $root = [Windows.Automation.AutomationElement]::FromHandle($app.MainWindowHandle)
            $names = $root.FindAll([Windows.Automation.TreeScope]::Descendants, [Windows.Automation.Condition]::TrueCondition) |
                ForEach-Object { $_.Current.Name } | Where-Object { $_ }
            Write-Host ('Development window: ' + ($names -join '; '))
        }
        $viteErrors = Join-Path $scratch 'vite-error.log'
        if (Test-Path $viteErrors) { Write-Host (Get-Content $viteErrors -Raw) }
        throw
    } finally {
        foreach ($process in @($app, $vite, $fixture)) {
            if (-not $process) { continue }
            if (-not $process.HasExited) { $process.Kill(); $process.WaitForExit() }
            $process.Dispose()
        }
        $env:PORTICO_DEV_VITE_PORT = $oldVite
        $env:PORTICO_DEV_FIXTURE_PORT = $oldFixture
    }
}

function Find-FileDialog([IntPtr]$Owner, [int]$ProcessId) {
    $thread = [DesktopSmokeWindows]::GetWindowThreadProcessId($Owner, [IntPtr]::Zero)
    $limit = [DateTime]::UtcNow.AddSeconds(5)
    do {
        foreach ($candidate in (Owned-TopLevelHandles $ProcessId)) {
            if ($candidate -ne $Owner.ToInt64() -and [DesktopSmokeWindows]::GetWindowThreadProcessId([IntPtr]$candidate, [IntPtr]::Zero) -eq $thread) {
                return [IntPtr]$candidate
            }
        }
        Start-Sleep -Milliseconds 50
    } while ([DateTime]::UtcNow -lt $limit)
    throw 'Native file dialog did not open'
}

function Invoke-TrayItem([string]$Label, [string]$Item, [int]$ProcessId) {
    $ae = [Windows.Automation.AutomationElement]
    $root = $ae::RootElement
    $children = [Windows.Automation.TreeScope]::Children
    $descendants = [Windows.Automation.TreeScope]::Descendants
    $tray = $root.FindFirst($children, [Windows.Automation.PropertyCondition]::new($ae::ClassNameProperty, 'Shell_TrayWnd'))
    if (-not $tray) { throw 'Explorer taskbar not found' }
    $byName = [Windows.Automation.PropertyCondition]::new($ae::NameProperty, $Label)
    $icon = $tray.FindFirst($descendants, $byName)
    if (-not $icon -or $icon.Current.IsOffscreen) {
        $overflow = $tray.FindFirst($descendants, [Windows.Automation.PropertyCondition]::new($ae::AutomationIdProperty, '1502'))
        if (-not $overflow) { throw 'Explorer tray overflow control not found' }
        $overflowClass = [Windows.Automation.OrCondition]::new(
            [Windows.Automation.PropertyCondition]::new($ae::ClassNameProperty, 'NotifyIconOverflowWindow'),
            [Windows.Automation.PropertyCondition]::new($ae::ClassNameProperty, 'TopLevelWindowForOverflowXamlIsland'))
        $visiblePanel = { $root.FindAll($children, $overflowClass) | Where-Object { -not $_.Current.IsOffscreen } | Select-Object -First 1 }
        if (-not (& $visiblePanel)) {
            $point = $overflow.GetClickablePoint()
            [DesktopSmokeWindows]::Click([int]$point.X, [int]$point.Y, $false)
        }
        $limit = [DateTime]::UtcNow.AddSeconds(5)
        do {
            $panel = & $visiblePanel
            $center = if ($panel) { [DesktopSmokeWindows]::TrayIconCenter($ProcessId) }
            if ($center -and [DesktopSmokeWindows]::HitsWindow($center[0], $center[1], [IntPtr]$panel.Current.NativeWindowHandle)) { break }
            $center = $null
            Start-Sleep -Milliseconds 50
        } while ([DateTime]::UtcNow -lt $limit)
        $icon = $null
    }
    if ($icon -and -not $icon.Current.IsOffscreen) {
        $point = $icon.GetClickablePoint()
        $center = @([int]$point.X, [int]$point.Y)
    }
    if (-not $center) { throw "Tray icon not found: $Label" }
    $hit = [DesktopSmokeWindows]::ClassAt($center[0], $center[1])
    [DesktopSmokeWindows]::Click($center[0], $center[1], $true)
    $menuWindow = [Windows.Automation.PropertyCondition]::new($ae::ClassNameProperty, '#32768')
    $owner = [Windows.Automation.PropertyCondition]::new($ae::ProcessIdProperty, $ProcessId)
    # Win32 popup menus need not expose their mnemonic items through UIA.
    $key = switch ($Item) { 'Show' { 0x53 }; 'Exit' { 0x58 }; default { throw "Unknown tray command: $Item" } }
    try {
        Wait-Condition {
            $menu = $root.FindFirst($children, [Windows.Automation.AndCondition]::new($menuWindow, $owner))
            if (-not $menu) { return $false }
            if ($menu.Current.IsOffscreen) { return $false }
            $foreground = [DesktopSmokeWindows]::GetForegroundWindow()
            if ($foreground -eq [IntPtr]::Zero) { return $false }
            if ($ae::FromHandle($foreground).Current.ProcessId -ne $ProcessId) { return $false }
            [DesktopSmokeWindows]::SelectMenuCommand($key)
            return $true
        } "tray menu command $Item"
    } catch {
        $classes = $root.FindAll($children, $owner) | ForEach-Object { "$($_.Current.ClassName):$($_.Current.Name)" }
        throw "$_; click $($center -join ',') hit $hit; fixture windows: $($classes -join ', ')"
    }
}

function Assert-NotificationClick([IntPtr]$Handle) {
    Write-Host 'Click the Windows notification banner titled Portico test. Enable banners and turn off Do Not Disturb before running this test.'
    Invoke-Button $Handle 'Show notification'
    Wait-Condition { Find-InWindow $Handle 'notification.show: ok' } 'native notification accepted'
    Wait-Condition { Find-InWindow $Handle 'Notification: activate' } 'notification click delivered to WebView' 30
    'notification_click=delivered'
}

function Assert-ShellServices {
    $log = Join-Path $scratch 'shell.log'
    $p = Start-Process $exe -ArgumentList '--shell-smoke' -PassThru -RedirectStandardError $log
    try {
        $null = $p.Handle
        Wait-Condition {
            $p.Refresh()
            if ($p.HasExited) { throw "Shell fixture exited: $(Get-Content $log -Raw)" }
            $p.MainWindowHandle -ne [IntPtr]::Zero -and (Find-InWindow $p.MainWindowHandle 'Local Portico API is ready.')
        } 'shell fixture ready'
        $hwnd = $p.MainWindowHandle
        if ((Get-Content $log -Raw) -notmatch '(?m)^listening_port=(\d+)\r?$') { throw 'No bound port reported' }
        $port = [int]$Matches[1]
        if ($InteractiveNotification) {
            Assert-NotificationClick $hwnd
            Invoke-Button $hwnd 'Close window'
            if (-not $p.WaitForExit(10000) -or $p.ExitCode -ne 0) { throw 'Notification fixture did not exit cleanly' }
            Assert-Closed $port
            return
        }
        foreach ($case in @(
            @('Open unapproved link', 'shell.openExternal: permission_denied'),
            @('Update tray', 'tray.update: platform_failure'),
            @('Create tray', 'tray.create: ok'),
            @('Update tray', 'tray.update: ok'),
            @('Remove tray', 'tray.destroy: ok'),
            @('Create tray', 'tray.create: ok'),
            @('Register shortcut', 'shortcut.register: ok'),
            @('Register shortcut', 'shortcut.register: shortcut_conflict')
        )) {
            Invoke-Button $hwnd $case[0]
            Wait-Condition { Find-InWindow $hwnd $case[1] } $case[1]
        }
        [DesktopSmokeWindows]::SendSampleHotkey()
        Wait-Condition { Find-InWindow $hwnd 'Shortcut: 17' } 'global hotkey action'
        Invoke-Button $hwnd 'Unregister shortcut'
        Wait-Condition { Find-InWindow $hwnd 'shortcut.unregister: ok' } 'shortcut unregistered'
        Invoke-Button $hwnd 'Register shortcut'
        Wait-Condition { Find-InWindow $hwnd 'shortcut.register: ok' } 'shortcut registered for cleanup'
        foreach ($case in @(
            @('Open file', 'dialog.openFile: canceled'),
            @('Save file', 'dialog.saveFile: canceled'),
            @('Select folder', 'dialog.selectFolder: canceled')
        )) {
            Invoke-Button $hwnd $case[0]
            $dialog = Find-FileDialog $hwnd $p.Id
            if (-not [DesktopSmokeWindows]::PostMessageW($dialog, 0x10, [IntPtr]::Zero, [IntPtr]::Zero)) {
                throw "Could not cancel $($case[0])"
            }
            Wait-Condition { Find-InWindow $hwnd $case[1] } $case[1]
        }
        $sample = Join-Path $scratch 'sample.txt'
        [IO.File]::WriteAllText($sample, 'fixture')
        $savePath = Join-Path $scratch 'save-target.txt'
        foreach ($case in @(
            @('Open file', 'dialog.openFile', $sample),
            @('Save file', 'dialog.saveFile', $savePath),
            @('Select folder', 'dialog.selectFolder', $scratch)
        )) {
            Invoke-Button $hwnd $case[0]
            $dialog = Find-FileDialog $hwnd $p.Id
            $root = [Windows.Automation.AutomationElement]::FromHandle($dialog)
            $id = [Windows.Automation.AutomationElement]::AutomationIdProperty
            $class = [Windows.Automation.AutomationElement]::ClassNameProperty
            $editId = switch ($case[1]) {
                'dialog.saveFile' { '1001' }
                'dialog.selectFolder' { '1152' }
                default { '1148' }
            }
            $name = $root.FindFirst([Windows.Automation.TreeScope]::Descendants, [Windows.Automation.AndCondition]::new(
                [Windows.Automation.PropertyCondition]::new($class, 'Edit'),
                [Windows.Automation.PropertyCondition]::new($id, $editId)))
            $confirm = $root.FindFirst([Windows.Automation.TreeScope]::Descendants, [Windows.Automation.AndCondition]::new(
                [Windows.Automation.PropertyCondition]::new($class, 'Button'),
                [Windows.Automation.PropertyCondition]::new($id, '1')))
            if (-not $name -or -not $confirm) {
                $controls = $root.FindAll([Windows.Automation.TreeScope]::Descendants, [Windows.Automation.Condition]::TrueCondition) |
                    Where-Object { $_.Current.ClassName -in 'Edit', 'Button', 'ComboBox', 'ComboBoxEx32' } |
                    ForEach-Object { "$($_.Current.ClassName)/$($_.Current.AutomationId)/$($_.Current.Name)" }
                throw "Missing native picker controls: $($case[0]); $($controls -join ', ')"
            }
            if ([DesktopSmokeWindows]::SendMessageW([IntPtr]$name.Current.NativeWindowHandle, 0x0c, [IntPtr]::Zero, $case[2]) -eq [IntPtr]::Zero -or
                -not [DesktopSmokeWindows]::PostMessageW([IntPtr]$confirm.Current.NativeWindowHandle, 0x00f5, [IntPtr]::Zero, [IntPtr]::Zero)) {
                throw "Could not submit native picker selection: $($case[0])"
            }
            Wait-Condition { Find-InWindow $hwnd "$($case[1]): $($case[2])" } "$($case[0]) path round trip"
        }
        if (Test-Path -LiteralPath $savePath) { throw 'Save dialog unexpectedly created the selected file' }
        if ([IO.File]::ReadAllText($sample) -ne 'fixture') { throw 'Open dialog changed the selected file' }
        if ($ExternalLink) {
            Invoke-Button $hwnd 'Open approved link'
            Wait-Condition { Find-InWindow $hwnd 'shell.openExternal: ok' } 'approved HTTPS URL handed to Windows'
            Wait-Condition {
                $foreground = [DesktopSmokeWindows]::GetForegroundWindow()
                if ($foreground -eq [IntPtr]::Zero -or $foreground -eq $hwnd) { return $false }
                $root = [Windows.Automation.AutomationElement]::FromHandle($foreground)
                $value = [Windows.Automation.PropertyCondition]::new([Windows.Automation.ValuePattern]::ValueProperty, 'https://example.com/')
                $display = [Windows.Automation.PropertyCondition]::new([Windows.Automation.ValuePattern]::ValueProperty, 'example.com')
                $root.FindFirst([Windows.Automation.TreeScope]::Descendants, [Windows.Automation.OrCondition]::new($value, $display))
            } 'approved target visible in the system browser' 15
            if (-not (Find-InWindow $hwnd 'Local Portico API is ready.') -or
                -not (Find-InWindow $hwnd 'shell.openExternal: ok') -or
                (@(Owned-TopLevelHandles $p.Id) -join ',') -ne "$($hwnd.ToInt64())") {
                throw 'Opening the approved URL changed the desktop document or its window'
            }
            'external_link=system_browser_opened; webview_unchanged=true'
        }
        # A shell notification can cover or steal focus from the overflow panel.
        if (-not $InteractiveTray) {
            Invoke-Button $hwnd 'Show notification'
            Wait-Condition { Find-InWindow $hwnd 'notification.show: ok' } 'native notification accepted'
        }
        Invoke-Button $hwnd 'Close window'
        Wait-Condition { @(Owned-TopLevelHandles $p.Id).Count -eq 0 } 'last window closed'
        if ($p.HasExited) { throw 'Tray did not keep Runtime alive' }
        Assert-HttpStatus $port '/' 200 @{}
        if ($InteractiveTray) {
            Invoke-TrayItem 'Portico shell test' 'Show' $p.Id
            Wait-Condition {
                $script:reopened = @(Owned-TopLevelHandles $p.Id) | Select-Object -First 1
                $script:reopened -and (Find-InWindow ([IntPtr]$script:reopened) 'Local Portico API is ready.')
            } 'tray reopened a ready window'
            Wait-Condition { Find-InWindow ([IntPtr]$script:reopened) 'Tray: show' } 'tray action delivered'
            Invoke-TrayItem 'Portico shell test' 'Exit' $p.Id
            if (-not $p.WaitForExit(10000) -or $p.ExitCode -ne 0) { throw 'Tray Exit did not close cleanly' }
            Assert-Closed $port
            if (-not [DesktopSmokeWindows]::SampleHotkeyReleased()) { throw 'Sample shortcut remained registered' }
            'tray_menu=reopened_then_exited; listener_and_hotkey_released=true'
        }
        'shell_services=dialog_path_round_trip/dialogs_canceled/tray_lifecycle/shortcut_action_and_conflict/external_denied; tray_kept_listener_alive=true'
        if (-not $InteractiveTray) { 'notification_accepted=true' }
    } catch {
        Write-Host (Get-Content $log -Raw)
        throw
    } finally {
        if (-not $p.HasExited) { $p.Kill(); $p.WaitForExit() }
        $p.Dispose()
    }
}

function Assert-MultiWindow {
    $log = Join-Path $scratch 'multi-window.log'
    $p = Start-Process $exe -ArgumentList '--multi-window' -PassThru -RedirectStandardError $log
    try {
        $null = $p.Handle
        $windows = @{}
        Wait-Condition {
            if ($p.HasExited) { throw "Multiwindow fixture exited: $(Get-Content $log -Raw)" }
            foreach ($hwnd in (Owned-TopLevelHandles $p.Id)) {
                $root = [Windows.Automation.AutomationElement]::FromHandle([IntPtr]$hwnd)
                $windows[$root.Current.Name] = [IntPtr]$hwnd
            }
            $windows.ContainsKey('Portico Desktop') -and $windows.ContainsKey('Portico Details') -and
                (Find-InWindow $windows['Portico Desktop'] 'Local Portico API is ready.') -and
                (Find-InWindow $windows['Portico Details'] 'Desktop deep link is ready.')
        } 'both WebViews ready'
        $primary = $windows['Portico Desktop']
        $details = $windows['Portico Details']
        if ([DesktopSmokeWindows]::GetForegroundWindow() -ne $primary) { throw 'Runtime did not focus primary window' }
        Wait-Condition {
            (Find-InWindow $primary 'Native window focused') -and (Find-InWindow $details 'Native window unfocused')
        } 'independent WebView focus events'
        $null = [DesktopSmokeWindows]::ShowWindow($primary, 6)
        Wait-Condition { Find-InWindow $details 'Native window focused' } 'second WebView focus event'
        $null = [DesktopSmokeWindows]::ShowWindow($primary, 9)
        Wait-Condition {
            (Find-InWindow $primary 'Native window focused') -and (Find-InWindow $details 'Native window unfocused')
        } 'focus restored only to primary'
        if ((Get-Content $log -Raw) -notmatch '(?m)^listening_port=(\d+)\r?$') { throw 'No bound port reported' }
        $port = [int]$Matches[1]
        Invoke-Button $primary 'Close window'
        Wait-Condition { @(Owned-TopLevelHandles $p.Id).Count -eq 1 } 'primary window destruction'
        if ($p.HasExited -or [IntPtr](Owned-TopLevelHandles $p.Id) -ne $details) { throw 'Bridge closed the wrong window' }
        Assert-HttpStatus $port '/' 200 @{}
        Invoke-Button $details 'Close window'
        if (-not $p.WaitForExit(10000) -or $p.ExitCode -ne 0) { throw 'Last window did not stop Runtime' }
        Assert-Closed $port
        'multi_window=two_ready_primary_focused_bridge_close_isolated_last_window_stopped'
    } finally {
        if (-not $p.HasExited) { $p.Kill(); $p.WaitForExit() }
        $p.Dispose()
    }
}

function Assert-BridgeCancellation {
    $log = Join-Path $scratch 'cancel.log'
    $p = Start-Process $exe -ArgumentList '--transport-probe' -PassThru -RedirectStandardError $log
    try {
        $null = $p.Handle
        Wait-Condition {
            $p.Refresh()
            if ($p.HasExited) { throw "Cancellation fixture exited: $(Get-Content $log -Raw)" }
            $p.MainWindowHandle -ne [IntPtr]::Zero -and (Find-InWindow $p.MainWindowHandle 'Local Portico API is ready.')
        } 'cancellation fixture ready'
        $hwnd = $p.MainWindowHandle
        Invoke-Button $hwnd 'Start slow read'
        Wait-Condition { (Get-Content $log -Raw) -match '(?m)^slow_entered\r?$' } 'slow handler entered'
        Invoke-Button $hwnd 'Cancel slow read'
        Wait-Condition { Find-InWindow $hwnd 'Slow read canceled.' } 'page cancellation'
        Wait-Condition { (Get-Content $log -Raw) -match '(?m)^bridge_request_canceled\r?$' } 'native worker canceled'
        Invoke-Button $hwnd 'Read after cancellation'
        Wait-Condition { Find-InWindow $hwnd 'Read after cancellation completed.' } 'bridge reusable after cancellation'
        if ((Get-Content $log -Raw) -notmatch '(?m)^listening_port=(\d+)\r?$') { throw 'No bound port reported' }
        $port = [int]$Matches[1]
        $null = Invoke-WebRequest -UseBasicParsing -Method Post -Uri "http://127.0.0.1:$port/probe/release" -TimeoutSec 3
        if (-not $p.CloseMainWindow() -or -not $p.WaitForExit(10000) -or $p.ExitCode -ne 0) { throw 'Cancellation fixture failed to close' }
        Assert-Closed $port
        'bridge_cancellation=page_and_native_worker_released'
    } finally {
        if (-not $p.HasExited) { $p.Kill(); $p.WaitForExit() }
        $p.Dispose()
    }
}

function Assert-SingleInstance {
    $ownerLog = Join-Path $scratch 'instance-owner.log'
    $secondLog = Join-Path $scratch 'instance-second.log'
    $owner = Start-Process $exe -PassThru -RedirectStandardError $ownerLog
    try {
        $null = $owner.Handle
        Wait-Condition {
            $owner.Refresh()
            if ($owner.HasExited) { throw "Owner exited: $(Get-Content $ownerLog -Raw)" }
            $owner.MainWindowHandle -ne [IntPtr]::Zero -and
                (Find-InWindow $owner.MainWindowHandle 'Local Portico API is ready.')
        } 'owner page'
        $hwnd = $owner.MainWindowHandle
        if ((Get-Content $ownerLog -Raw) -notmatch '(?m)^listening_port=(\d+)\r?$') { throw 'Owner listener missing' }
        $port = [int]$Matches[1]
        Invoke-Button $hwnd 'Minimize window'
        Wait-Condition { [DesktopSmokeWindows]::IsIconic($hwnd) } 'owner minimized'
        $second = Start-Process $exe -PassThru -RedirectStandardError $secondLog
        try {
            $null = $second.Handle
            if (-not $second.WaitForExit(5000) -or $second.ExitCode -ne 0) { throw 'Second instance did not exit normally' }
            if ((Get-Content $secondLog -Raw).Trim() -ne 'already_running: window_found=true') {
                throw 'Second instance did not take the activation-only path'
            }
        } finally {
            if (-not $second.HasExited) { $second.Kill(); $second.WaitForExit() }
            $second.Dispose()
        }
        Wait-Condition { -not [DesktopSmokeWindows]::IsIconic($hwnd) } 'owner restored by second instance'
        Assert-HttpStatus $port '/' 200 @{}
        Invoke-Button $hwnd 'Close window'
        if (-not $owner.WaitForExit(10000) -or $owner.ExitCode -ne 0) { throw 'Owner did not close normally' }
        Assert-Closed $port
        'single_instance=second_exited_owner_restored_listener_alive_then_released'
    } finally {
        if (-not $owner.HasExited) { $owner.Kill(); $owner.WaitForExit() }
        $owner.Dispose()
    }
}

try {
    if ($LifecycleOnly) { . (Join-Path $PSScriptRoot 'lifecycle_smoke.ps1'); Assert-Lifecycle; return }
    if ($ShellOnly) { Assert-ShellServices; return }
    if ($DevExecutable) { Assert-DevTransport; return }
    $negative = Join-Path $scratch 'negative'
    New-Item -ItemType Directory $negative | Out-Null
    Copy-Item -LiteralPath $exe -Destination $negative
    $fake = Join-Path $negative 'WebView2Loader.dll'
    & zig cc -target x86_64-windows-gnu -shared (Join-Path $PSScriptRoot 'runtime_missing.c') -o $fake
    if ($LASTEXITCODE -ne 0) { throw 'Building negative discovery fixture failed' }
    Observe (Join-Path $negative ([IO.Path]::GetFileName($exe))) '' $true
    & zig cc -target x86_64-windows-gnu -DPORTICO_TEST_CREATE_FAILURE -shared `
        (Join-Path $PSScriptRoot 'runtime_missing.c') -lole32 -o $fake
    if ($LASTEXITCODE -ne 0) { throw 'Building initialization failure fixture failed' }
    Assert-StartupExit 1 'PlatformFailure'
    'webview_create_failed: exit=1 listener_released=true'
    & zig cc -target x86_64-windows-gnu -DPORTICO_TEST_DELAYED -shared `
        -Wno-dll-attribute-on-redeclaration -I $compat -I $include `
        (Join-Path $PSScriptRoot 'runtime_missing.c') -lole32 -luser32 -o $fake
    if ($LASTEXITCODE -ne 0) { throw 'Building late completion fixture failed' }
    Assert-StartupExit 0 'late_completion_ignored'
    'early_close: delayed_STA_completion_ignored=true listener_released=true'
    $clipboardLog = Join-Path $scratch 'clipboard.log'
    $clipboardApp = Start-Process $exe -ArgumentList '--clipboard-smoke' -PassThru -RedirectStandardError $clipboardLog
    try {
        $null = $clipboardApp.Handle
        if (-not $clipboardApp.WaitForExit(5000) -or $clipboardApp.ExitCode -ne 0 -or
            (Get-Content $clipboardLog -Raw) -notmatch 'clipboard_service=unicode_roundtrip') {
            throw "Native clipboard service failed (exit $($clipboardApp.ExitCode)): $(Get-Content $clipboardLog -Raw)"
        }
        'clipboard_service=unicode_roundtrip'
    } finally {
        if (-not $clipboardApp.HasExited) { $clipboardApp.Kill(); $clipboardApp.WaitForExit() }
        $clipboardApp.Dispose()
    }
    Observe $exe 'Static page rendered by WebView2 Evergreen.' $false '--static'
    Assert-SingleInstance
    Assert-MultiWindow
    Observe $exe 'Local Portico API is ready.' $false
    Observe $exe 'Local Portico API is ready.' $false '--deny-native'
    Observe $exe 'Desktop deep link is ready.' $false '--deep-link'
    $observer = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, 0)
    $script:emptyObserverConnections = 0
    $observer.Start()
    $env:PORTICO_TEST_OBSERVER_PORT = $observer.LocalEndpoint.Port
    $control = [Net.Sockets.TcpClient]::new()
    try {
        $control.Connect('127.0.0.1', $observer.LocalEndpoint.Port)
        $bytes = [Text.Encoding]::ASCII.GetBytes("GET /control HTTP/1.1`r`nHost: 127.0.0.1`r`n`r`n")
        $control.GetStream().Write($bytes, 0, $bytes.Length)
        $detected = $false
        try { Assert-ObserverQuiet 'positive control' } catch {
            if ($_.Exception.Message -ne 'Observer received request bytes: positive control') { throw }
            $detected = $true
        }
        if (-not $detected) { throw 'Observer did not detect control request bytes' }
    } finally { $control.Dispose() }
    'observer_control=reachable'
    Observe $exe 'Local Portico API is ready.' $false '--transport-probe'
    Observe $exe 'Local Portico API is ready.' $false '--transport-probe' $true
    Assert-BridgeCancellation
} finally {
    $env:PORTICO_TEST_APP_ID = $oldAppId
    if ($observer) { $observer.Stop() }
    $env:PORTICO_TEST_OBSERVER_PORT = $oldObserver
    Remove-Item -LiteralPath $scratch -Recurse -Force -ErrorAction SilentlyContinue
    Remove-Item -LiteralPath $appData -Recurse -Force -ErrorAction SilentlyContinue
}
