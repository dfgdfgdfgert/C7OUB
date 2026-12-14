@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"

REM --- find a Python interpreter ---
set "PY="
where python >nul 2>&1 && set "PY=python"
if not defined PY (
  where py >nul 2>&1 && set "PY=py -3"
)
if not defined PY (
  where python3 >nul 2>&1 && set "PY=python3"
)
if not defined PY (
  echo.
  echo  Python was not found on PATH.
  echo  Install Python 3 from https://www.python.org/downloads/
  echo  and make sure "Add Python to PATH" is checked, then run this again.
  echo.
  pause
  exit /b 1
)

REM --- if already running, just open the game ---
netstat -ano | findstr ":8080" | findstr "LISTENING" >nul 2>&1
if %errorlevel%==0 (
  echo Cork7 mirror is already running. Opening browser...
  start "" "http://localhost:8080/"
  timeout /t 2 /nobreak >nul
  exit /b 0
)

echo Starting Cork7 offline mirror...
start "Cork7 Offline Server" /min %PY% serve.py 8080

REM --- wait for the server to come up (max 20 seconds) ---
set /a TRIES=0
:wait
timeout /t 1 /nobreak >nul
netstat -ano | findstr ":8080" | findstr "LISTENING" >nul 2>&1
if %errorlevel%==0 goto ready
set /a TRIES+=1
if %TRIES% LSS 20 goto wait
echo Server did not start within 20 seconds. Check for errors in the
echo minimized "Cork7 Offline Server" window.
pause
exit /b 1

:ready
echo Ready. Opening http://localhost:8080/
start "" "http://localhost:8080/"
echo.
echo Leave the minimized "Cork7 Offline Server" window running.
echo Run STOP.BAT when you want to shut it down.
timeout /t 3 /nobreak >nul
exit /b 0
