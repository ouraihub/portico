@echo off
setlocal EnableExtensions DisableDelayedExpansion
set "mode=%~2"
if not defined mode set "mode=full"
if not "%~3"=="" goto usage
if /i "%mode%"=="none" exit /b 0
if /i not "%mode%"=="light" if /i not "%mode%"=="full" goto usage
set "names="
if "%~1"=="root" set "names=hello users"
if "%~1"=="ssr-svelte" set "names=ssr-svelte"
if "%~1"=="personal-workbench" set "names=personal-workbench"
if "%~1"=="desktop" set "names=portico-desktop-example"
if "%~1"=="workbench-desktop" set "names=workbench-desktop"
if not defined names goto usage
pushd "%~dp0.." || exit /b 1
if not "%~1"=="root" (
    call :plain "examples" || goto failed
    call :plain "examples\%~1" || goto failed
    cd "examples\%~1" || goto failed
)
if not exist "build.zig" goto failed
call :plain ".zig-cache" || goto failed
if exist ".zig-cache\" (
    echo Removing "%CD%\.zig-cache"...
    rd /s /q ".zig-cache" || goto failed
    if exist ".zig-cache\" goto failed
)
if /i "%mode%"=="full" (
    call :plain "zig-out" || goto failed
    call :outputs "zig-out\bin" || goto failed
    call :plain "zig-out\portico-release" || goto failed
    call :outputs "zig-out\portico-release\bin" || goto failed
    if "%~1"=="workbench-desktop" (
        call :plain "zig-out\portico-acceptance" || goto failed
        call :outputs "zig-out\portico-acceptance\bin" || goto failed
    )
)
popd
echo Cleanup complete. Release files, data, dependencies and assets were kept.
exit /b 0

:plain
for %%I in ("%~1") do set "attrs=%%~aI"
if not defined attrs exit /b 0
if /i "%attrs:l=%"=="%attrs%" exit /b 0
echo ERROR: Refusing reparse point "%~1". 1>&2
exit /b 1

:outputs
call :plain "%~1" || exit /b 1
if not exist "%~1\" exit /b 0
for %%N in (%names%) do (
    call :remove "%~1\%%N.exe" || exit /b 1
    call :remove "%~1\%%N.pdb" || exit /b 1
)
if "%names%"=="portico-desktop-example" goto loader
if "%names%"=="workbench-desktop" goto loader
exit /b 0
:loader
call :remove "%~1\WebView2Loader.dll" || exit /b 1
call :remove "%~1\WebView2-LICENSE.txt" || exit /b 1
exit /b 0

:remove
call :plain "%~1" || exit /b 1
if exist "%~1\" exit /b 1
if not exist "%~1" exit /b 0
echo Removing "%~1"...
del /q "%~1" || exit /b 1
if exist "%~1" exit /b 1
exit /b 0

:usage
echo Usage: scripts\clean.bat [none^|light^|full] 1>&2
exit /b 2
:failed
echo ERROR: Cleanup failed in "%CD%". Check paths and running builds. 1>&2
popd
exit /b 1
