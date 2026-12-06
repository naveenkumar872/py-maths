@echo off
title Programming in Java - U23ITTCO2
cd /d "%~dp0.."
echo.
echo   Programming in Java (U23ITTCO2) - Unit I Interactive Workbook
echo   -------------------------------------------------------------
echo   Opening http://localhost:8000/java/ in your browser.
echo   Keep this window open while you use the lab. Close it when you finish.
echo.

set "PY="
where python >nul 2>nul && set "PY=python"
if not defined PY where py >nul 2>nul && set "PY=py"
if not defined PY (
  echo   Python is not installed on this computer.
  echo   Open java\index.html directly or install Python to start the local server.
  pause
  exit /b 1
)

start "" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:8000/java/"
%PY% -m http.server 8000
