@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0build-portico-release.ps1" %*
set "build_exit=%errorlevel%"
if not "%build_exit%"=="0" (
    echo.
    echo Build failed with exit code %build_exit%. See the output above.
    pause
)
exit /b %build_exit%
