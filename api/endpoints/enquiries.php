<?php
/**
 * PrefAero Enquiries API Endpoint
 * 
 * Handles CRUD operations for flight enquiries
 * 
 * GET    /api/endpoints/enquiries.php         - List enquiries
 * GET    /api/endpoints/enquiries.php?id=123  - Get single enquiry
 * POST   /api/endpoints/enquiries.php         - Create enquiry
 * PUT    /api/endpoints/enquiries.php?id=123  - Update enquiry
 * DELETE /api/endpoints/enquiries.php?id=123  - Delete enquiry
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../auth/Auth.php';
require_once __DIR__ . '/../config/database.php';

$auth = new Auth();
$auth->requireAuth();

$db = new Database();
$conn = $db->getConnection();
$currentUser = $auth->getCurrentUser();

$method = $_SERVER['REQUEST_METHOD'];

/**
 * GET - List enquiries or get single enquiry
 */
if ($method === 'GET') {
    
    // Get single enquiry by ID
    if (isset($_GET['id'])) {
        $enquiryId = $_GET['id'];
        
        // Build query based on user role
        $query = "SELECT e.*, 
                  u.first_name, u.last_name, u.email,
                  (SELECT COUNT(*) FROM quotes WHERE enquiry_id = e.id) as quotes_count
                  FROM enquiries e
                  JOIN users u ON e.user_id = u.id
                  WHERE e.id = :enquiry_id";
        
        // Customers can only see their own enquiries
        if ($currentUser['role'] === 'customer') {
            $query .= " AND e.user_id = :user_id";
        }
        
        $stmt = $conn->prepare($query);
        $stmt->bindParam(':enquiry_id', $enquiryId);
        
        if ($currentUser['role'] === 'customer') {
            $stmt->bindParam(':user_id', $currentUser['id']);
        }
        
        $stmt->execute();
        $enquiry = $stmt->fetch();
        
        if (!$enquiry) {
            http_response_code(404);
            echo json_encode(['success' => false, 'message' => 'Enquiry not found']);
            exit;
        }
        
        // Get enquiry legs
        $legsQuery = "SELECT * FROM enquiry_legs WHERE enquiry_id = :enquiry_id ORDER BY leg_number";
        $legsStmt = $conn->prepare($legsQuery);
        $legsStmt->bindParam(':enquiry_id', $enquiryId);
        $legsStmt->execute();
        $enquiry['legs'] = $legsStmt->fetchAll();
        
        // Get quotes if user is customer or admin
        if ($currentUser['role'] !== 'operator') {
            $quotesQuery = "SELECT q.*, a.registration, a.type as aircraft_type, a.category,
                           u.company_name as operator_name
                           FROM quotes q
                           JOIN aircraft a ON q.aircraft_id = a.id
                           JOIN users u ON q.operator_id = u.id
                           WHERE q.enquiry_id = :enquiry_id
                           ORDER BY q.created_at DESC";
            $quotesStmt = $conn->prepare($quotesQuery);
            $quotesStmt->bindParam(':enquiry_id', $enquiryId);
            $quotesStmt->execute();
            $enquiry['quotes'] = $quotesStmt->fetchAll();
        }
        
        echo json_encode(['success' => true, 'enquiry' => $enquiry]);
        exit;
    }
    
    // List enquiries
    $query = "SELECT e.*, 
              u.first_name, u.last_name, u.email,
              (SELECT COUNT(*) FROM quotes WHERE enquiry_id = e.id) as quotes_count
              FROM enquiries e
              JOIN users u ON e.user_id = u.id";
    
    // Filter by user role
    if ($currentUser['role'] === 'customer') {
        $query .= " WHERE e.user_id = :user_id";
    } elseif ($currentUser['role'] === 'operator') {
        // Operators see open enquiries
        $query .= " WHERE e.status IN ('pending', 'quotes_received')";
    }
    
    $query .= " ORDER BY e.created_at DESC";
    
    $stmt = $conn->prepare($query);
    
    if ($currentUser['role'] === 'customer') {
        $stmt->bindParam(':user_id', $currentUser['id']);
    }
    
    $stmt->execute();
    $enquiries = $stmt->fetchAll();
    
    // Get legs for each enquiry
    foreach ($enquiries as &$enquiry) {
        $legsQuery = "SELECT * FROM enquiry_legs WHERE enquiry_id = :enquiry_id ORDER BY leg_number";
        $legsStmt = $conn->prepare($legsQuery);
        $legsStmt->bindParam(':enquiry_id', $enquiry['id']);
        $legsStmt->execute();
        $enquiry['legs'] = $legsStmt->fetchAll();
    }
    
    echo json_encode(['success' => true, 'enquiries' => $enquiries]);
    exit;
}

/**
 * POST - Create new enquiry
 */
if ($method === 'POST') {
    $auth->requireRole('customer');
    
    $data = json_decode(file_get_contents("php://input"), true);
    
    // Validate required fields
    if (!isset($data['trip_type']) || !isset($data['passengers']) || !isset($data['legs'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Missing required fields']);
        exit;
    }
    
    try {
        $conn->beginTransaction();
        
        // Insert enquiry
        $query = "INSERT INTO enquiries (user_id, trip_type, passengers, notes, status) 
                  VALUES (:user_id, :trip_type, :passengers, :notes, 'pending')";
        $stmt = $conn->prepare($query);
        $stmt->bindParam(':user_id', $currentUser['id']);
        $stmt->bindParam(':trip_type', $data['trip_type']);
        $stmt->bindParam(':passengers', $data['passengers']);
        $notes = $data['notes'] ?? null;
        $stmt->bindParam(':notes', $notes);
        $stmt->execute();
        
        $enquiryId = $conn->lastInsertId();
        
        // Insert legs
        $legQuery = "INSERT INTO enquiry_legs (enquiry_id, leg_number, from_airport, to_airport, 
                     flight_date, preferred_time, passengers) 
                     VALUES (:enquiry_id, :leg_number, :from_airport, :to_airport, 
                     :flight_date, :preferred_time, :passengers)";
        $legStmt = $conn->prepare($legQuery);
        
        foreach ($data['legs'] as $index => $leg) {
            $legStmt->bindParam(':enquiry_id', $enquiryId);
            $legNumber = $index + 1;
            $legStmt->bindParam(':leg_number', $legNumber);
            $legStmt->bindParam(':from_airport', $leg['from_airport']);
            $legStmt->bindParam(':to_airport', $leg['to_airport']);
            $legStmt->bindParam(':flight_date', $leg['flight_date']);
            $preferredTime = $leg['preferred_time'] ?? null;
            $legStmt->bindParam(':preferred_time', $preferredTime);
            $legStmt->bindParam(':passengers', $leg['passengers']);
            $legStmt->execute();
        }
        
        $conn->commit();
        
        http_response_code(201);
        echo json_encode([
            'success' => true,
            'message' => 'Enquiry created successfully',
            'enquiry_id' => $enquiryId
        ]);
        
    } catch(PDOException $e) {
        $conn->rollBack();
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
    }
    
    exit;
}

/**
 * PUT - Update enquiry
 */
if ($method === 'PUT') {
    $auth->requireRole(['customer', 'admin']);
    
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Enquiry ID required']);
        exit;
    }
    
    $enquiryId = $_GET['id'];
    $data = json_decode(file_get_contents("php://input"), true);
    
    // Verify ownership (customers can only update their own)
    if ($currentUser['role'] === 'customer') {
        $checkQuery = "SELECT user_id FROM enquiries WHERE id = :id";
        $checkStmt = $conn->prepare($checkQuery);
        $checkStmt->bindParam(':id', $enquiryId);
        $checkStmt->execute();
        $enquiry = $checkStmt->fetch();
        
        if (!$enquiry || $enquiry['user_id'] != $currentUser['id']) {
            http_response_code(403);
            echo json_encode(['success' => false, 'message' => 'Access denied']);
            exit;
        }
    }
    
    // Update enquiry
    $query = "UPDATE enquiries SET ";
    $params = [];
    
    if (isset($data['status'])) {
        $query .= "status = :status, ";
        $params[':status'] = $data['status'];
    }
    if (isset($data['notes'])) {
        $query .= "notes = :notes, ";
        $params[':notes'] = $data['notes'];
    }
    
    $query = rtrim($query, ', ');
    $query .= " WHERE id = :id";
    $params[':id'] = $enquiryId;
    
    $stmt = $conn->prepare($query);
    foreach ($params as $key => $value) {
        $stmt->bindValue($key, $value);
    }
    $stmt->execute();
    
    echo json_encode(['success' => true, 'message' => 'Enquiry updated successfully']);
    exit;
}

/**
 * DELETE - Delete enquiry
 */
if ($method === 'DELETE') {
    $auth->requireRole(['customer', 'admin']);
    
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Enquiry ID required']);
        exit;
    }
    
    $enquiryId = $_GET['id'];
    
    // Verify ownership
    if ($currentUser['role'] === 'customer') {
        $checkQuery = "SELECT user_id FROM enquiries WHERE id = :id";
        $checkStmt = $conn->prepare($checkQuery);
        $checkStmt->bindParam(':id', $enquiryId);
        $checkStmt->execute();
        $enquiry = $checkStmt->fetch();
        
        if (!$enquiry || $enquiry['user_id'] != $currentUser['id']) {
            http_response_code(403);
            echo json_encode(['success' => false, 'message' => 'Access denied']);
            exit;
        }
    }
    
    $query = "DELETE FROM enquiries WHERE id = :id";
    $stmt = $conn->prepare($query);
    $stmt->bindParam(':id', $enquiryId);
    $stmt->execute();
    
    echo json_encode(['success' => true, 'message' => 'Enquiry deleted successfully']);
    exit;
}

http_response_code(405);
echo json_encode(['success' => false, 'message' => 'Method not allowed']);
?>
