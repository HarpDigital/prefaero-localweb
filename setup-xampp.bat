@echo off
REM PrefAero XAMPP Setup Helper
REM Run this AFTER installing XAMPP

echo.
echo ========================================
echo   PrefAero XAMPP Setup Helper
echo ========================================
echo.

REM Check if XAMPP is installed
if not exist "C:\xampp\mysql\bin\mysql.exe" (
    echo [X] XAMPP not found at C:\xampp
    echo.
    echo Please install XAMPP first:
    echo 1. Go to https://www.apachefriends.org/download.html
    echo 2. Download XAMPP for Windows
    echo 3. Install to C:\xampp
    echo 4. Run this script again
    echo.
    pause
    exit /b 1
)

echo [OK] XAMPP found
echo.

REM Check if MySQL is running
tasklist /FI "IMAGENAME eq mysqld.exe" 2>NUL | find /I /N "mysqld.exe">NUL
if not "%ERRORLEVEL%"=="0" (
    echo [!] MySQL is not running
    echo.
    echo Please start MySQL:
    echo 1. Open XAMPP Control Panel
    echo 2. Click START next to MySQL
    echo 3. Run this script again
    echo.
    pause
    exit /b 1
)

echo [OK] MySQL is running
echo.

echo ========================================
echo   Creating Database
echo ========================================
echo.

REM Create database and import schema
cd C:\xampp\mysql\bin

echo Creating prefaero database...
mysql -u root -e "CREATE DATABASE IF NOT EXISTS prefaero CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

if errorlevel 1 (
    echo [X] Failed to create database
    echo.
    echo If you set a MySQL password during installation, you'll need to:
    echo 1. Edit api\config\config.php
    echo 2. Set DB_PASS to your password
    echo 3. Use: mysql -u root -p -e "CREATE DATABASE prefaero;"
    echo.
    pause
    exit /b 1
)

echo [OK] Database created
echo.

echo Importing schema...
mysql -u root prefaero < "%~dp0database\schema.sql"

if errorlevel 1 (
    echo [X] Failed to import schema
    pause
    exit /b 1
)

echo [OK] Schema imported
echo.

echo Importing test data...
mysql -u root prefaero < "%~dp0database\test-data.sql"

if errorlevel 1 (
    echo [X] Failed to import test data
    pause
    exit /b 1
)

echo [OK] Test data imported
echo.

echo ========================================
echo   Setting up API in XAMPP
echo ========================================
echo.

REM Create symbolic link or copy files
echo Creating link to API folder in XAMPP...

if exist "C:\xampp\htdocs\prefaero-api" (
    echo [i] prefaero-api already exists in htdocs
) else (
    mklink /D "C:\xampp\htdocs\prefaero-api" "%~dp0api" 2>NUL
    
    if errorlevel 1 (
        echo [!] Could not create symbolic link (needs admin rights)
        echo [i] Copying files instead...
        xcopy "%~dp0api" "C:\xampp\htdocs\prefaero-api" /E /I /Y
        echo [OK] Files copied
    ) else (
        echo [OK] Symbolic link created
    )
)

echo.

echo ========================================
echo   Configuring Frontend
echo ========================================
echo.

REM Create .env.local
if exist ".env.local" (
    echo [i] .env.local already exists
) else (
    echo NEXT_PUBLIC_API_URL=http://localhost/prefaero-api > .env.local
    echo [OK] Created .env.local
)

echo.

echo ========================================
echo   Installing Node Dependencies
echo ========================================
echo.

if not exist "node_modules" (
    echo Installing npm packages (this may take a minute)...
    call npm install
    
    if errorlevel 1 (
        echo [X] npm install failed
        pause
        exit /b 1
    )
    
    echo [OK] Dependencies installed
) else (
    echo [i] node_modules already exists
)

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo [OK] Database: prefaero (9 tables, test data loaded)
echo [OK] Backend API: http://localhost/prefaero-api
echo [OK] Frontend configured
echo.
echo ========================================
echo   Next Steps:
echo ========================================
echo.
echo 1. Make sure XAMPP Apache is running:
echo    - Open XAMPP Control Panel
echo    - Click START next to Apache (if not green)
echo.
echo 2. Test the backend API:
echo    - Open browser: http://localhost/prefaero-api/auth/me.php
echo    - You should see a JSON response
echo.
echo 3. Start the Next.js development server:
echo    - Run: npm run dev
echo.
echo 4. Open your browser:
echo    - Go to: http://localhost:3000
echo    - Login with: test / test
echo.
echo ========================================
echo   Useful URLs:
echo ========================================
echo.
echo Frontend:     http://localhost:3000
echo Backend API:  http://localhost/prefaero-api
echo phpMyAdmin:   http://localhost/phpmyadmin
echo XAMPP:        http://localhost/dashboard
echo.
echo Press any key to start Next.js dev server...
pause >nul

echo.
echo Starting Next.js...
echo.
npm run dev
