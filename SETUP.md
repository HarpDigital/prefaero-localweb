# PrefAero Backend Setup Guide

Complete guide to setting up and running the PrefAero platform with database and APIs.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Database Setup](#database-setup)
3. [PHP Configuration](#php-configuration)
4. [API Testing](#api-testing)
5. [Frontend Integration](#frontend-integration)
6. [Development Login](#development-login)
7. [Troubleshooting](#troubleshooting)

---

## 1. Prerequisites

### Required Software

- **PHP 7.4+** (PHP 8.x recommended)
- **MySQL 8.x**
- **Node.js 18+** (for Next.js)
- **Web server** (Apache, Nginx, or PHP built-in server)

### Checking Your Environment

```bash
# Check PHP version
php -v

# Check MySQL version
mysql --version

# Check Node version
node -v
```

---

## 2. Database Setup

### Step 1: Create Database

Open MySQL command line or phpMyAdmin and run:

```sql
CREATE DATABASE prefaero CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Step 2: Create Database User (Optional but Recommended)

```sql
CREATE USER 'prefaero_user'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT ALL PRIVILEGES ON prefaero.* TO 'prefaero_user'@'localhost';
FLUSH PRIVILEGES;
```

### Step 3: Import Schema

```bash
# Navigate to the database folder
cd database

# Import schema
mysql -u root -p prefaero < schema.sql

# Import test data (optional for development)
mysql -u root -p prefaero < test-data.sql
```

### Step 4: Verify Database

```sql
USE prefaero;
SHOW TABLES;

-- You should see 9 tables:
-- users, enquiries, enquiry_legs, aircraft, quotes, 
-- bookings, commission_payments, user_settings, platform_settings
```

---

## 3. PHP Configuration

### Step 1: Update Database Credentials

Edit `api/config/config.php`:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'prefaero');
define('DB_USER', 'prefaero_user');  // or 'root'
define('DB_PASS', 'your_password');   // your MySQL password
```

### Step 2: Configure Development Mode

In `api/config/config.php`:

```php
// Development Mode Settings
define('DEV_MODE', true);              // Set to false in production
define('DEV_USERNAME', 'test');        // Test login username
define('DEV_PASSWORD', 'test');        // Test login password
define('DEV_ADMIN_EMAIL', 'harpdigital@outlook.com');
```

### Step 3: Set Up PHP Server

#### Option A: PHP Built-in Server (Development)

```bash
# From the project root
cd api
php -S localhost:8000
```

Your API will be available at `http://localhost:8000`

#### Option B: Apache/Nginx

Make sure your web server's document root points to the project folder and can execute PHP files.

**Apache .htaccess** (if needed):

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^api/(.*)$ api/$1 [L]
```

### Step 4: Update Next.js API Configuration

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

If using Apache/Nginx on different port:

```env
NEXT_PUBLIC_API_URL=http://localhost/api
```

---

## 4. API Testing

### Test Database Connection

Create `api/test-connection.php`:

```php
<?php
require_once 'config/database.php';

$db = new Database();
if ($db->testConnection()) {
    echo json_encode(['success' => true, 'message' => 'Database connected!']);
} else {
    echo json_encode(['success' => false, 'message' => 'Connection failed']);
}
?>
```

Test it:

```bash
php api/test-connection.php
# Should output: {"success":true,"message":"Database connected!"}
```

### Test Authentication

Using cURL or Postman:

```bash
# Test login (development mode)
curl -X POST http://localhost:8000/auth/login.php \
  -H "Content-Type: application/json" \
  -d '{"email":"test","password":"test","role":"customer"}'

# Expected response:
{
  "success": true,
  "message": "Login successful (DEV MODE)",
  "user": {
    "id": 2,
    "email": "test@customer.com",
    "role": "customer",
    "name": "Test Customer"
  },
  "dev_mode": true
}
```

### Test Other Endpoints

```bash
# Get enquiries (requires authentication)
curl http://localhost:8000/endpoints/enquiries.php

# Get quotes
curl http://localhost:8000/endpoints/quotes.php

# Get aircraft
curl http://localhost:8000/endpoints/aircraft.php
```

---

## 5. Frontend Integration

### Step 1: Install Dependencies

```bash
npm install
# or
pnpm install
```

### Step 2: Update Root Layout

Edit `app/layout.tsx` to include AuthProvider:

```tsx
import { AuthProvider } from '@/contexts/AuthContext'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
```

### Step 3: Start Development Server

```bash
npm run dev
# Next.js will run on http://localhost:3000
```

### Step 4: Test the Full Stack

1. Navigate to `http://localhost:3000/auth/login`
2. Enter credentials:
   - **Username**: `test`
   - **Password**: `test`
   - **Role**: Select Customer, Operator, or Admin
3. You should be redirected to the appropriate dashboard

---

## 6. Development Login

### Test Users (from test-data.sql)

#### Development Mode (test/test)

When DEV_MODE is enabled, use:
- **Username**: `test`
- **Password**: `test`
- **Role**: Choose customer, operator, or admin

This will log you in as:
- **Customer**: Test Customer (test@customer.com)
- **Operator**: Test Operator (test@operator.com)
- **Admin**: Harp Admin (harpdigital@outlook.com)

#### Real Users (when DEV_MODE is false)

All test users have password: `test`

**Customers:**
- test@customer.com
- john.smith@example.com
- emma.wilson@example.com

**Operators:**
- test@operator.com (Test Aviation Ltd)
- contact@skyexec.com (SkyExec Aviation)
- bookings@elitejets.com (Elite Jets Limited)

**Admin:**
- harpdigital@outlook.com

---

## 7. Troubleshooting

### Database Connection Fails

**Problem**: "Database Connection Error"

**Solutions**:
1. Verify MySQL is running: `mysql -u root -p`
2. Check credentials in `api/config/config.php`
3. Ensure database exists: `SHOW DATABASES;`
4. Check user permissions: `SHOW GRANTS FOR 'prefaero_user'@'localhost';`

### CORS Errors

**Problem**: "Access-Control-Allow-Origin" error in browser

**Solutions**:
1. Make sure PHP files have CORS headers:
   ```php
   header('Access-Control-Allow-Origin: *');
   ```
2. Update `ALLOWED_ORIGINS` in `config.php`
3. For production, restrict to your domain only

### Session Not Persisting

**Problem**: User logs in but session doesn't persist

**Solutions**:
1. Check PHP session configuration:
   ```bash
   php -i | grep session
   ```
2. Ensure `credentials: 'include'` in API client
3. Check that cookies are enabled in browser
4. For cross-domain, update CORS to include credentials

### API Returns 404

**Problem**: API endpoints return "Not Found"

**Solutions**:
1. Verify PHP server is running
2. Check file paths are correct
3. Test with: `http://localhost:8000/auth/login.php`
4. Check web server configuration (.htaccess for Apache)

### Enquiry/Quote Creation Fails

**Problem**: "Foreign key constraint fails"

**Solutions**:
1. Ensure user is logged in (user_id exists)
2. For quotes: verify aircraft_id belongs to operator
3. For quotes: verify enquiry_id exists
4. Check database logs: `SHOW ENGINE INNODB STATUS;`

---

## 📝 Next Steps

### Production Deployment

Before deploying to production:

1. **Disable Development Mode**:
   ```php
   define('DEV_MODE', false);
   define('ENVIRONMENT', 'production');
   ```

2. **Secure Secrets**:
   - Change `JWT_SECRET` and `PASSWORD_PEPPER`
   - Use strong database passwords
   - Never commit `config.php` to version control

3. **Configure CORS**:
   ```php
   define('ALLOWED_ORIGINS', [
       'https://yourdomain.com'
   ]);
   ```

4. **Enable HTTPS**:
   - Get SSL certificate
   - Force HTTPS redirects
   - Update API_BASE_URL to https://

5. **Optimize Database**:
   - Add indexes for frequently queried fields
   - Set up regular backups
   - Configure connection pooling

### Adding Features

The system is designed to be easily extended:

- **Add tables**: Create new tables and API endpoints
- **Add fields**: Alter existing tables (use migrations in production)
- **Add roles**: Extend the user roles enum
- **Add reports**: Query across multiple tables with JOINs

---

## 🆘 Getting Help

If you encounter issues:

1. Check PHP error log: `tail -f /var/log/php_errors.log`
2. Check MySQL error log: `tail -f /var/log/mysql/error.log`
3. Enable error display in PHP (development only):
   ```php
   error_reporting(E_ALL);
   ini_set('display_errors', 1);
   ```
4. Check browser console for JavaScript errors
5. Use browser DevTools Network tab to inspect API calls

---

## ✅ Verification Checklist

- [ ] MySQL 8.x installed and running
- [ ] PHP 7.4+ installed
- [ ] Database `prefaero` created
- [ ] Schema imported successfully
- [ ] Test data imported (optional)
- [ ] `api/config/config.php` configured with correct credentials
- [ ] PHP server running (built-in or Apache/Nginx)
- [ ] Test connection successful
- [ ] Login API working
- [ ] Next.js dev server running
- [ ] Can log in via frontend
- [ ] Can access dashboard

---

## 🎉 Success!

You should now have a fully functional PrefAero platform with:
- ✅ MySQL database with proper relationships
- ✅ PHP backend with RESTful APIs
- ✅ Authentication system
- ✅ Next.js frontend connected to backend
- ✅ Test data for development

Happy coding! 🚀
