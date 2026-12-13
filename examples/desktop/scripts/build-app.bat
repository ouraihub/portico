@echo off
setlocal EnableExtensions DisableDelayedExpansion
pushd "%~dp0.." || exit /b 1
call "%~dp0..\..\..\scripts\package-windows.bat" desktop %*
set "result=%errorlevel%"
popd
if /i not "%CI%"=="true" pause
exit /b %result%
