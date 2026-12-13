@echo off
setlocal EnableExtensions DisableDelayedExpansion
rem Called by the project's scripts\build-app.bat with the project root as cwd.
set "project=%~1"
set "mode=%~2"
if not defined mode set "mode=light"
if not "%~3"=="" goto usage
if /i not "%mode%"=="none" if /i not "%mode%"=="light" if /i not "%mode%"=="full" goto usage
set "phase=prerequisites"
set "zig_path="
if defined ZIG_EXE (
    for %%I in ("%ZIG_EXE%") do set "zig_path=%%~fI"
) else (
    for /f "delims=" %%I in ('where.exe zig.exe 2^>nul') do if not defined zig_path set "zig_path=%%I"
)
if not defined zig_path goto no_zig
if not exist "%zig_path%" goto no_zig
set "zig_version="
for /f "delims=" %%V in ('call "%zig_path%" version ^|^| echo ZIG_VERSION_FAILED') do (
    if defined zig_version goto no_zig
    set "zig_version=%%V"
)
if not "%zig_version%"=="0.17.1" goto no_zig
for %%I in ("%zig_path%") do set "PATH=%%~dpI;%PATH%"
set "stage=zig-out\portico-release"
set "release=-Dtarget=x86_64-windows-gnu -Doptimize=ReleaseSafe --prefix %stage% --summary all"
if not exist "build.zig" goto fail
call :plain ".zig-cache" || goto fail
call :plain "zig-out" || goto fail
call :plain "%stage%" || goto fail
call :plain "%stage%\bin" || goto fail
call :plain "dist" || goto fail
set "phase=build and test"
echo [1/3] Windows x64 ReleaseSafe: %project%
if "%project%"=="root" goto framework
if "%project%"=="desktop" goto desktop
if "%project%"=="ssr-svelte" goto ssr
if "%project%"=="personal-workbench" goto personal
goto usage

:framework
set "programs=hello users"
"%zig_path%" build %release% check test test-compile-errors install || goto fail
goto verify

:ssr
set "programs=ssr-svelte"
"%zig_path%" build %release% test install || goto fail
goto verify

:personal
set "programs=personal-workbench"
"%zig_path%" build %release% install || goto fail
set "phase=isolated SQLite smoke test"
node "%~dp0workbench-smoke.mjs" "%stage%\bin\personal-workbench.exe" || goto fail
goto verify

:desktop
set "programs=portico-desktop-example"
set "sdk=%WEBVIEW2_SDK%"
if not defined sdk set "sdk=%USERPROFILE%\.nuget\packages\microsoft.web.webview2\1.0.4370.26"
if not defined WEBVIEW2_SDK if not exist "%sdk%\LICENSE.txt" set "sdk=%CD%\..\..\..\t00-portico-bridge-fixture\sdk"
for %%I in ("%sdk%") do set "sdk=%%~fI"
set "loader=%sdk%\runtimes\win-x64\native\WebView2Loader.dll"
if not exist "%sdk%\LICENSE.txt" goto no_sdk
certutil.exe -hashfile "%loader%" SHA256 | findstr.exe /i /x "37996d81f0f3a13e93549f74f722fce25d70b00e93e4a470c34b75d7231bfd1d" >nul || goto no_sdk
"%zig_path%" build %release% "-Dwebview2-sdk=%sdk%" test install || goto fail
fc.exe /b "%loader%" "%stage%\bin\WebView2Loader.dll" >nul || goto fail

:verify
set "phase=artifact verification"
echo [2/3] Checking staged binaries...
for %%N in (%programs%) do (
    call :artifact "%stage%\bin\%%N.exe" || goto fail
)
set "phase=installation"
echo [3/3] Installing and verifying files in dist...
if not exist "dist\" mkdir "dist" || goto fail
if "%project%"=="root" (
    call :plain "dist\resources" || goto fail
    call :plain "dist\resources\application.zon" || goto fail
    if not exist "dist\resources\" mkdir "dist\resources" || goto fail
    if exist "dist\resources\application.zon\" goto fail
    if not exist "dist\resources\application.zon" (
        call :install "examples\users\resources\application.zon" "dist\resources\application.zon" || goto fail
    )
)
if "%project%"=="desktop" (
    call :install "%stage%\bin\WebView2Loader.dll" "dist\WebView2Loader.dll" || goto fail
    call :install "%sdk%\LICENSE.txt" "dist\WebView2-LICENSE.txt" || goto fail
)
for %%N in (%programs%) do (
    call :install "%stage%\bin\%%N.exe" "dist\%%N.exe" || goto fail
)
if /i "%mode%"=="none" exit /b 0
set "CI=true"
echo [post-clean] %mode%
call "scripts\clean.bat" %mode% || goto cleanup_failed
exit /b 0

:plain
for %%I in ("%~1") do set "attrs=%%~aI"
if not defined attrs exit /b 0
if /i "%attrs:l=%"=="%attrs%" exit /b 0
echo ERROR: Refusing reparse point "%~1". 1>&2
exit /b 1

:artifact
call :plain "%~1" || exit /b 1
if not exist "%~1" goto invalid
if exist "%~1\" goto invalid
for %%F in ("%~1") do if "%%~zF"=="0" goto invalid
exit /b 0
:invalid
echo ERROR: Missing or invalid artifact "%~1". 1>&2
exit /b 1

:install
call :artifact "%~1" || exit /b 1
call :plain "%~2" || exit /b 1
if exist "%~2\" goto install_failed
set "pending=%~2.package-%RANDOM%-%RANDOM%"
if exist "%pending%" goto install_failed
copy /b /y "%~1" "%pending%" >nul || goto install_failed
fc.exe /b "%~1" "%pending%" >nul || goto install_failed
move /y "%pending%" "%~2" >nul || goto install_failed
fc.exe /b "%~1" "%~2" >nul || goto install_failed
echo Installed "%CD%\%~2"
exit /b 0
:install_failed
echo ERROR: Cannot replace or verify "%~2". Close running copies before retrying. 1>&2
exit /b 1

:no_sdk
echo ERROR: Set WEBVIEW2_SDK to the extracted x64 WebView2 SDK 1.0.4370.26. 1>&2
exit /b 1
:no_zig
echo ERROR: Install Zig 0.17.1 on PATH or set ZIG_EXE. 1>&2
exit /b 1
:usage
echo Usage: scripts\build-app.bat [none^|light^|full] 1>&2
exit /b 2
:cleanup_failed
echo ERROR: Installed to dist but cleanup failed. Retry scripts\clean.bat %mode%. 1>&2
exit /b 1
:fail
echo ERROR: Packaging stopped during %phase%. Intermediate files were kept. 1>&2
exit /b 1
