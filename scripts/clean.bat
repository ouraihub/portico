@echo off
setlocal EnableExtensions DisableDelayedExpansion
pushd "%~dp0.." || exit /b 1
call "%~dp0clean-windows.bat" root %*
set "result=%errorlevel%"
popd
if /i not "%CI%"=="true" pause
exit /b %result%
