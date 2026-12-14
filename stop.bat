@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"

set "FOUND=0"
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8080" ^| findstr "LISTENING"') do (
  echo Stopping Cork7 server process %%a ...
  taskkill /PID %%a /F >nul 2>&1
  set "FOUND=1"
)

if "%FOUND%"=="0" (
  echo Cork7 server does not appear to be running on port 8080.
) else (
  echo Cork7 server stopped.
)
timeout /t 2 /nobreak >nul
