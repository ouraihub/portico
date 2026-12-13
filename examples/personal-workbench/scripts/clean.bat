@echo off
setlocal EnableExtensions DisableDelayedExpansion
pushd "%~dp0.." || exit /b 1
call "%~dp0..\..\..\scripts\clean-windows.bat" personal-workbench %*
set "result=%errorlevel%"
popd
if /i not "%CI%"=="true" pause
exit /b %result%
