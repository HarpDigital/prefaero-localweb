<?php
/**
 * PrefAero Configuration Example
 * 
 * Copy this file to config.php and update with your settings
 * NEVER commit config.php to version control
 */

// Database Configuration
define('DB_HOST', 'localhost');
define('DB_NAME', 'prefaero');
define('DB_USER', 'root');
define('DB_PASS', '');

// Environment
define('ENVIRONMENT', 'development'); // development, staging, production

// Development Mode Settings
define('DEV_MODE', true); // Set to false in production
define('DEV_USERNAME', 'test');
define('DEV_PASSWORD', 'test');
define('DEV_ADMIN_EMAIL', 'harpdigital@outlook.com');

// Security
define('JWT_SECRET', 'your-secret-key-change-in-production'); // Change this!
define('PASSWORD_PEPPER', 'additional-secret-for-password-hashing'); // Change this!

// Session Configuration
define('SESSION_LIFETIME', 3600); // 1 hour in seconds
define('SESSION_NAME', 'prefaero_session');

// CORS Settings (for Next.js frontend)
define('ALLOWED_ORIGINS', [
    'http://localhost:3000',
    'http://localhost:3001',
    'https://yourdomain.com' // Add your production domain
]);

// Error Reporting
if (ENVIRONMENT === 'development') {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
}

// Timezone
date_default_timezone_set('Europe/London');

?>
