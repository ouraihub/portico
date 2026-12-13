@echo off
setlocal EnableExtensions DisableDelayedExpansion
set "clean_mode="
set "sdk_arg="
:arguments
if [%1]==[] goto parsed
if /i "%~1"=="-WebView2Sdk" goto sdk_argument
if defined clean_mode goto usage
if /i not "%~1"=="none" if /i not "%~1"=="light" if /i not "%~1"=="full" goto usage
set "clean_mode=%~1"
shift /1
goto arguments

:sdk_argument
if defined sdk_arg goto usage
if "%~2"=="" goto usage
set "sdk_arg=%~f2"
shift /1
shift /1
goto arguments

:parsed
if not defined clean_mode set "clean_mode=light"
if defined sdk_arg set "WEBVIEW2_SDK=%sdk_arg%"
if defined WEBVIEW2_SDK for %%I in ("%WEBVIEW2_SDK%") do set "WEBVIEW2_SDK=%%~fI"
if defined ZIG_EXE for %%I in ("%ZIG_EXE%") do set "ZIG_EXE=%%~fI"
if not defined ZIG_EXE set "ZIG_EXE=zig.exe"
pushd "%~dp0.." || exit /b 1
if defined WEBVIEW2_SDK goto sdk_ready
set "WEBVIEW2_SDK=%USERPROFILE%\.nuget\packages\microsoft.web.webview2\1.0.4370.26"
if not exist "%WEBVIEW2_SDK%\Microsoft.Web.WebView2.nuspec" for %%I in ("..\..\..\t00-portico-bridge-fixture\sdk") do set "WEBVIEW2_SDK=%%~fI"
:sdk_ready
set "ZIG_LIB_DIR="
set "ZIG_LOCAL_PKG_DIR=%CD%\zig-pkg"
set "ZIG_LOCAL_CACHE_DIR=%CD%\.zig-cache"
set "RELEASE_TEMP=%ZIG_LOCAL_CACHE_DIR%\portico-%RANDOM%-%RANDOM%"
set "release=-Dtarget=x86_64-windows-gnu -Doptimize=ReleaseSafe"

set "phase=checking tools and WebView2 SDK"
echo [1/6] %phase%...
node scripts\release-files.mjs prepare || goto failed
call pnpm --dir frontend --version >"%RELEASE_TEMP%\pnpm-version.txt" || goto failed
"%ZIG_EXE%" fmt --check build.zig src || goto failed

set "phase=preparing private Zig 0.17.1 library"
echo [2/6] %phase%...
node scripts\release-files.mjs toolchain || goto failed
"%ZIG_EXE%" build --fetch=all "-Dwebview2-sdk=%WEBVIEW2_SDK%" || goto failed
set "myzql=myzql-0.0.0-XU5aADXNBQC6nnZbXda4_p9Li19m_MENYfDw7j1iChXy"
rem Apply against the private tree, not the enclosing Portico Git checkout.
set "GIT_CEILING_DIRECTORIES=%ZIG_LOCAL_CACHE_DIR%"
git -C "%RELEASE_TEMP%" apply --ignore-space-change "%ZIG_LOCAL_PKG_DIR%\%myzql%\contrib\zig-std-tls-client-certificate-request.patch" || goto failed
set "ZIG_LIB_DIR=%RELEASE_TEMP%\lib"
node scripts\release-files.mjs patch || goto failed

set "phase=building frontend"
echo [3/6] %phase%...
call pnpm --dir frontend install --frozen-lockfile || goto failed
call pnpm --dir frontend run check || goto failed
call pnpm --dir frontend run build || goto failed

set "phase=building Windows x64 ReleaseSafe and acceptance binaries"
echo [4/6] %phase%...
node scripts\release-files.mjs reset-stages || goto failed
"%ZIG_EXE%" build %release% "-Dwebview2-sdk=%WEBVIEW2_SDK%" -Dacceptance=false --prefix "zig-out\portico-release" test install --summary all || goto failed
"%ZIG_EXE%" build %release% "-Dwebview2-sdk=%WEBVIEW2_SDK%" -Dacceptance=true --prefix "zig-out\portico-acceptance" || goto failed
node scripts\release-files.mjs stage || goto failed

set "phase=headless desktop acceptance smoke"
echo [5/6] %phase%...
rem The smoke helper supplies its own temporary data directory for --serve-only.
set "PORTICO_TEST_DATA_DIR="
set "PORTICO_TEST_PORT=0"
node "..\..\scripts\workbench-smoke.mjs" "%CD%\zig-out\portico-acceptance\bin\workbench-desktop.exe" desktop || goto failed

set "phase=packaging, installing and verifying dist"
echo [6/6] %phase%...
"%SystemRoot%\System32\tar.exe" -acf "%RELEASE_TEMP%\workbench-desktop-windows-x64.zip" ^
    -C "zig-out\portico-release\bin" workbench-desktop.exe WebView2Loader.dll WebView2-LICENSE.txt ^
    -C "%RELEASE_TEMP%\package" data/README-setup.txt || goto failed
node scripts\release-files.mjs install || goto failed
echo Release verified: "%CD%\dist\workbench-desktop-windows-x64.zip"
set "CI=true"
call scripts\clean.bat %clean_mode%
set "result=%errorlevel%"
if not "%result%"=="0" echo ERROR: Release installed but cleanup failed. Retry scripts\clean.bat %clean_mode% 1>&2
popd
exit /b %result%

:failed
echo ERROR: Failed while %phase%. Close any running Workbench before repackaging. 1>&2
popd
if /i not "%CI%"=="true" pause
exit /b 1

:usage
echo Usage: %~nx0 [none^|light^|full] [-WebView2Sdk "SDK path"] 1>&2
exit /b 2
