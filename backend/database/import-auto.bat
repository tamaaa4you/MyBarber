@echo off
echo ========================================
echo  MyBarber Database Import (Auto)
echo ========================================
echo.
echo Importing database to mybarber_db...
echo.

mysql -u root mybarber_db < seed-safe.sql

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo  SUCCESS! Database imported
    echo ========================================
    echo.
    echo Check data:
    mysql -u root mybarber_db -e "SELECT COUNT(*) as barbers FROM barbers; SELECT COUNT(*) as products FROM products;"
    echo.
) else (
    echo.
    echo ========================================
    echo  ERROR! Import failed
    echo  Error code: %ERRORLEVEL%
    echo ========================================
)
