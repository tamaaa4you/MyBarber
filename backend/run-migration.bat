@echo off
echo ========================================
echo   MyBarber Database Migration
echo   Adding Google Sign-In Fields
echo ========================================
echo.

REM Check if MySQL is running
echo Checking MySQL connection...
mysql -u root -e "SELECT 1" 2>nul
if errorlevel 1 (
    echo [ERROR] MySQL is not running or not accessible
    echo Please start XAMPP MySQL first
    pause
    exit /b 1
)

echo [OK] MySQL is running
echo.

REM Run migration
echo Running migration...
mysql -u root mybarber_db < database\migrations\add_google_signin_fields.sql

if errorlevel 1 (
    echo [ERROR] Migration failed
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Migration completed successfully!
echo ========================================
echo.
echo New columns added:
echo   - google_id (VARCHAR 255, UNIQUE)
echo   - profile_picture (TEXT)
echo.

REM Verify migration
echo Verifying migration...
mysql -u root mybarber_db -e "DESCRIBE users;"

echo.
echo [SUCCESS] Database is ready!
echo You can now start the backend server.
echo.
pause
