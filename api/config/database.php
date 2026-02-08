<?php
/**
 * PrefAero Database Connection Class
 * 
 * Simple PDO-based database connection for MySQL 8.x
 * Suitable for shared hosting environments
 * 
 * Features:
 * - Singleton pattern (one connection per request)
 * - Prepared statements for security
 * - Error handling with helpful messages
 * - UTF-8 support
 */

class Database {
    
    // Database credentials
    private $host = 'localhost';
    private $db_name = 'prefaero';
    private $username = 'root';  // Change for production
    private $password = '';      // Change for production
    private $charset = 'utf8mb4';
    
    // PDO connection
    private $conn = null;
    
    /**
     * Get database connection
     * Creates connection if it doesn't exist (singleton)
     * 
     * @return PDO|null Database connection or null on failure
     */
    public function getConnection() {
        
        // Return existing connection if available
        if ($this->conn !== null) {
            return $this->conn;
        }
        
        try {
            // Build DSN (Data Source Name)
            $dsn = "mysql:host={$this->host};dbname={$this->db_name};charset={$this->charset}";
            
            // PDO options for better error handling and security
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,  // Throw exceptions on errors
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,        // Fetch as associative array
                PDO::ATTR_EMULATE_PREPARES   => false,                   // Use real prepared statements
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES {$this->charset}" // Set charset
            ];
            
            // Create PDO connection
            $this->conn = new PDO($dsn, $this->username, $this->password, $options);
            
        } catch(PDOException $e) {
            // Log error (in production, log to file instead of displaying)
            error_log("Database Connection Error: " . $e->getMessage());
            
            // Return null on failure
            return null;
        }
        
        return $this->conn;
    }
    
    /**
     * Close database connection
     */
    public function closeConnection() {
        $this->conn = null;
    }
    
    /**
     * Test database connection
     * Useful for setup and debugging
     * 
     * @return bool True if connection successful
     */
    public function testConnection() {
        $conn = $this->getConnection();
        return $conn !== null;
    }
}
?>
