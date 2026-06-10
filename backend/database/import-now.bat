@echo off
echo ========================================
echo  MyBarber Database Import
echo ========================================
echo.
echo This will drop and recreate all tables
echo Press Ctrl+C to cancel, or
pause

echo.
echo Importing database...
mysql -u root mybarber_db < seed-safe.sql

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo  SUCCESS! Database imported
    echo ========================================
    echo.
    echo Now restart backend:
    echo   1. Press Ctrl+C in backend terminal
    echo   2. Run: npm start
    echo.
) else (
    echo.
    echo ========================================
    echo  ERROR! Import failed
    echo ========================================
    echo.
    echo Please check:
    echo   1. MySQL is running (XAMPP)
    echo   2. Database mybarber_db exists
    echo.
)

pause
