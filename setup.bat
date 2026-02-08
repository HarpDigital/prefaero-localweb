@echo off
REM PrefAero Quick Setup Script for Windows
REM Run this script to set up the development environment

echo.
echo ================================
echo   PrefAero Quick Setup
echo ================================
echo.

echo Checking prerequisites...
echo.

REM Check PHP
php -v >nul 2>&1
if errorlevel 1 (
    echo [X] PHP is not installed. Please install PHP 7.4+ first.
    pause
    exit /b 1
)
echo [OK] PHP found

REM Check MySQL
mysql --version >nul 2>&1
if errorlevel 1 (
    echo [X] MySQL is not installed. Please install MySQL 8.x first.
    pause
    exit /b 1
)
echo [OK] MySQL found

REM Check Node
node -v >nul 2>&1
if errorlevel 1 (
    echo [X] Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)
echo [OK] Node.js found

echo.
echo ================================
echo   Database Setup
echo ================================
echo.
echo Please enter your MySQL root password when prompted.
echo.

REM Create database
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS prefaero CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci; USE prefaero; source database/schema.sql; source database/test-data.sql;"

if errorlevel 1 (
    echo [X] Database setup failed. Please check your MySQL credentials.
    pause
    exit /b 1
)
echo [OK] Database created and populated

echo.
echo ================================
echo   Backend Configuration
echo ================================
echo.

REM Create config.php if it doesn't exist
if not exist "api\config\config.php" (
    copy "api\config\config.example.php" "api\config\config.php"
    echo [OK] Created api\config\config.php
    echo [!] Please update database credentials in api\config\config.php
) else (
    echo [i] api\config\config.php already exists
)

echo.
echo ================================
echo   Frontend Dependencies
echo ================================
echo.

call npm install
if errorlevel 1 (
    echo [X] npm install failed
    pause
    exit /b 1
)
echo [OK] Dependencies installed

echo.
echo ================================
echo   Environment Configuration
echo ================================
echo.

REM Create .env.local if it doesn't exist
if not exist ".env.local" (
    echo NEXT_PUBLIC_API_URL=http://localhost:8000 > .env.local
    echo [OK] Created .env.local
) else (
    echo [i] .env.local already exists
)

echo.
echo ================================
echo   Setup Complete!
echo ================================
echo.
echo Next steps:
echo.
echo 1. Update database credentials in api\config\config.php
echo 2. Start PHP backend:
echo    cd api
echo    php -S localhost:8000
echo.
echo 3. In a NEW command prompt, start Next.js:
echo    npm run dev
echo.
echo 4. Open http://localhost:3000/auth/login
echo 5. Login with: test / test (choose any role)
echo.
echo Documentation:
echo - Setup guide: SETUP.md
echo - API docs: API.md  
echo - Implementation summary: IMPLEMENTATION_SUMMARY.md
echo.
echo Happy coding!
echo.
pause
