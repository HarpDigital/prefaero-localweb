<?php
/**
 * PrefAero Authentication Helper
 * 
 * Simple authentication functions for development and production
 * Handles login, session management, and role-based access
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';

class Auth {
    
    private $db;
    private $conn;
    
    public function __construct() {
        $this->db = new Database();
        $this->conn = $this->db->getConnection();
    }
    
    /**
     * Start session if not already started
     */
    private function startSession() {
        if (session_status() === PHP_SESSION_NONE) {
            session_name(SESSION_NAME);
            session_start();
        }
    }
    
    /**
     * Login user
     * Supports both real authentication and development mode
     * 
     * @param string $email User email or 'test'
     * @param string $password User password
     * @return array Response with success status and user data
     */
    public function login($email, $password) {
        $this->startSession();
        
        // Development Mode: Allow test/test login for any role
        if (DEV_MODE && $email === DEV_USERNAME && $password === DEV_PASSWORD) {
            return $this->devModeLogin();
        }
        
        // Production Mode: Real authentication
        try {
            // Get user by email
            $query = "SELECT id, email, password_hash, role, first_name, last_name, 
                            company_name, status FROM users WHERE email = :email LIMIT 1";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(':email', $email);
            $stmt->execute();
            
            $user = $stmt->fetch();
            
            // Check if user exists
            if (!$user) {
                return [
                    'success' => false,
                    'message' => 'Invalid email or password'
                ];
            }
            
            // Check if user is active
            if ($user['status'] !== 'active') {
                return [
                    'success' => false,
                    'message' => 'Account is not active. Please contact support.'
                ];
            }
            
            // Verify password
            if (!password_verify($password, $user['password_hash'])) {
                return [
                    'success' => false,
                    'message' => 'Invalid email or password'
                ];
            }
            
            // Set session data
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['email'] = $user['email'];
            $_SESSION['role'] = $user['role'];
            $_SESSION['name'] = $user['first_name'] . ' ' . $user['last_name'];
            $_SESSION['logged_in'] = true;
            $_SESSION['login_time'] = time();
            
            return [
                'success' => true,
                'message' => 'Login successful',
                'user' => [
                    'id' => $user['id'],
                    'email' => $user['email'],
                    'role' => $user['role'],
                    'name' => $user['first_name'] . ' ' . $user['last_name'],
                    'company' => $user['company_name']
                ]
            ];
            
        } catch(PDOException $e) {
            return [
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
            ];
        }
    }
    
    /**
     * Development mode login
     * Returns a test user based on role parameter or defaults to customer
     * 
     * @return array Login response
     */
    private function devModeLogin() {
        // Check if role is specified in request
        $role = isset($_GET['role']) ? $_GET['role'] : 'customer';
        
        // Validate role
        if (!in_array($role, ['customer', 'operator', 'admin'])) {
            $role = 'customer';
        }
        
        // Create test user data based on role
        $testUsers = [
            'customer' => [
                'id' => 2,
                'email' => 'test@customer.com',
                'role' => 'customer',
                'name' => 'Test Customer',
                'company' => null
            ],
            'operator' => [
                'id' => 5,
                'email' => 'test@operator.com',
                'role' => 'operator',
                'name' => 'Test Operator',
                'company' => 'Test Aviation Ltd'
            ],
            'admin' => [
                'id' => 1,
                'email' => DEV_ADMIN_EMAIL,
                'role' => 'admin',
                'name' => 'Harp Admin',
                'company' => null
            ]
        ];
        
        $user = $testUsers[$role];
        
        // Set session data
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['email'] = $user['email'];
        $_SESSION['role'] = $user['role'];
        $_SESSION['name'] = $user['name'];
        $_SESSION['logged_in'] = true;
        $_SESSION['login_time'] = time();
        $_SESSION['dev_mode'] = true;
        
        return [
            'success' => true,
            'message' => 'Login successful (DEV MODE)',
            'user' => $user,
            'dev_mode' => true
        ];
    }
    
    /**
     * Register new user
     * 
     * @param array $userData User registration data
     * @return array Response with success status
     */
    public function register($userData) {
        try {
            // Hash password
            $passwordHash = password_hash($userData['password'], PASSWORD_DEFAULT);
            
            // Prepare insert query
            $query = "INSERT INTO users (email, password_hash, role, first_name, last_name, 
                     phone, company_name, aoc_number, status) 
                     VALUES (:email, :password_hash, :role, :first_name, :last_name, 
                     :phone, :company_name, :aoc_number, :status)";
            
            $stmt = $this->conn->prepare($query);
            
            // Set status based on role (operators need approval)
            $status = ($userData['role'] === 'operator') ? 'pending' : 'active';
            
            // Bind parameters
            $stmt->bindParam(':email', $userData['email']);
            $stmt->bindParam(':password_hash', $passwordHash);
            $stmt->bindParam(':role', $userData['role']);
            $stmt->bindParam(':first_name', $userData['first_name']);
            $stmt->bindParam(':last_name', $userData['last_name']);
            $stmt->bindParam(':phone', $userData['phone']);
            $stmt->bindParam(':company_name', $userData['company_name']);
            $stmt->bindParam(':aoc_number', $userData['aoc_number']);
            $stmt->bindParam(':status', $status);
            
            if ($stmt->execute()) {
                $userId = $this->conn->lastInsertId();
                
                // Create default user settings
                $settingsQuery = "INSERT INTO user_settings (user_id) VALUES (:user_id)";
                $settingsStmt = $this->conn->prepare($settingsQuery);
                $settingsStmt->bindParam(':user_id', $userId);
                $settingsStmt->execute();
                
                return [
                    'success' => true,
                    'message' => 'Registration successful',
                    'user_id' => $userId,
                    'status' => $status
                ];
            }
            
            return [
                'success' => false,
                'message' => 'Registration failed'
            ];
            
        } catch(PDOException $e) {
            if ($e->getCode() == 23000) { // Duplicate entry
                return [
                    'success' => false,
                    'message' => 'Email already registered'
                ];
            }
            return [
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
            ];
        }
    }
    
    /**
     * Logout user
     */
    public function logout() {
        $this->startSession();
        session_unset();
        session_destroy();
        return [
            'success' => true,
            'message' => 'Logout successful'
        ];
    }
    
    /**
     * Check if user is logged in
     * 
     * @return bool True if logged in
     */
    public function isLoggedIn() {
        $this->startSession();
        return isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true;
    }
    
    /**
     * Get current user data
     * 
     * @return array|null User data or null if not logged in
     */
    public function getCurrentUser() {
        $this->startSession();
        
        if (!$this->isLoggedIn()) {
            return null;
        }
        
        return [
            'id' => $_SESSION['user_id'],
            'email' => $_SESSION['email'],
            'role' => $_SESSION['role'],
            'name' => $_SESSION['name']
        ];
    }
    
    /**
     * Check if user has required role
     * 
     * @param string|array $requiredRole Role(s) required
     * @return bool True if user has required role
     */
    public function hasRole($requiredRole) {
        $this->startSession();
        
        if (!$this->isLoggedIn()) {
            return false;
        }
        
        $userRole = $_SESSION['role'];
        
        if (is_array($requiredRole)) {
            return in_array($userRole, $requiredRole);
        }
        
        return $userRole === $requiredRole;
    }
    
    /**
     * Require authentication
     * Sends 401 response if not logged in
     */
    public function requireAuth() {
        if (!$this->isLoggedIn()) {
            http_response_code(401);
            echo json_encode([
                'success' => false,
                'message' => 'Authentication required'
            ]);
            exit;
        }
    }
    
    /**
     * Require specific role
     * Sends 403 response if user doesn't have required role
     * 
     * @param string|array $requiredRole Role(s) required
     */
    public function requireRole($requiredRole) {
        $this->requireAuth();
        
        if (!$this->hasRole($requiredRole)) {
            http_response_code(403);
            echo json_encode([
                'success' => false,
                'message' => 'Insufficient permissions'
            ]);
            exit;
        }
    }
}
?>
