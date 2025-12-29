@echo off
echo ========================================
echo   Gait Analysis Portal - Quick Start
echo ========================================
echo.
echo Starting local web server...
echo.
echo The website will open in your browser at:
echo http://localhost:8000
echo.
echo Login Credentials:
echo.
echo DOCTORS:
echo   Username: dr.smith    Password: doctor123
echo   Username: dr.jones    Password: doctor123
echo.
echo PATIENTS:
echo   Username: john.doe    Password: patient123
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

cd /d "%~dp0"
start http://localhost:8000
python -m http.server 8000
