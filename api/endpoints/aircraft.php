<?php
/**
 * PrefAero Aircraft API Endpoint
 * 
 * Handles CRUD operations for aircraft fleet
 * 
 * GET  /api/endpoints/aircraft.php         - List aircraft
 * GET  /api/endpoints/aircraft.php?id=123  - Get single aircraft
 * POST /api/endpoints/aircraft.php         - Create aircraft (operator)
 * PUT  /api/endpoints/aircraft.php?id=123  - Update aircraft
 * DELETE /api/endpoints/aircraft.php?id=123 - Delete aircraft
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
 * GET - List aircraft or get single aircraft
 */
if ($method === 'GET') {
    
    // Get single aircraft by ID
    if (isset($_GET['id'])) {
        $aircraftId = $_GET['id'];
        
        $query = "SELECT a.*, u.company_name as operator_name
                  FROM aircraft a
                  JOIN users u ON a.operator_id = u.id
                  WHERE a.id = :aircraft_id";
        
        // Operators can only see their own aircraft
        if ($currentUser['role'] === 'operator') {
            $query .= " AND a.operator_id = :operator_id";
        }
        
        $stmt = $conn->prepare($query);
        $stmt->bindParam(':aircraft_id', $aircraftId);
        
        if ($currentUser['role'] === 'operator') {
            $stmt->bindParam(':operator_id', $currentUser['id']);
        }
        
        $stmt->execute();
        $aircraft = $stmt->fetch();
        
        if (!$aircraft) {
            http_response_code(404);
            echo json_encode(['success' => false, 'message' => 'Aircraft not found']);
            exit;
        }
        
        echo json_encode(['success' => true, 'aircraft' => $aircraft]);
        exit;
    }
    
    // List aircraft
    $query = "SELECT a.*, u.company_name as operator_name
              FROM aircraft a
              JOIN users u ON a.operator_id = u.id";
    
    $whereConditions = [];
    $params = [];
    
    // Filter by operator for operator role
    if ($currentUser['role'] === 'operator') {
        $whereConditions[] = "a.operator_id = :operator_id";
        $params[':operator_id'] = $currentUser['id'];
    }
    
    // Filter by operator_id if provided (admin use)
    if (isset($_GET['operator_id']) && $currentUser['role'] === 'admin') {
        $whereConditions[] = "a.operator_id = :operator_id";
        $params[':operator_id'] = $_GET['operator_id'];
    }
    
    // Filter by status
    if (isset($_GET['status'])) {
        $whereConditions[] = "a.status = :status";
        $params[':status'] = $_GET['status'];
    }
    
    // Filter by category
    if (isset($_GET['category'])) {
        $whereConditions[] = "a.category = :category";
        $params[':category'] = $_GET['category'];
    }
    
    if (!empty($whereConditions)) {
        $query .= " WHERE " . implode(" AND ", $whereConditions);
    }
    
    $query .= " ORDER BY a.created_at DESC";
    
    $stmt = $conn->prepare($query);
    foreach ($params as $key => $value) {
        $stmt->bindValue($key, $value);
    }
    
    $stmt->execute();
    $aircraft = $stmt->fetchAll();
    
    echo json_encode(['success' => true, 'aircraft' => $aircraft]);
    exit;
}

/**
 * POST - Create new aircraft (operators only)
 */
if ($method === 'POST') {
    $auth->requireRole('operator');
    
    $data = json_decode(file_get_contents("php://input"), true);
    
    // Validate required fields
    $required = ['registration', 'type', 'category', 'seats'];
    foreach ($required as $field) {
        if (!isset($data[$field])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => ucfirst($field) . ' is required']);
            exit;
        }
    }
    
    try {
        $query = "INSERT INTO aircraft (operator_id, registration, type, category, seats, 
                  year_of_manufacture, base_airport, status) 
                  VALUES (:operator_id, :registration, :type, :category, :seats, 
                  :year_of_manufacture, :base_airport, :status)";
        
        $stmt = $conn->prepare($query);
        $stmt->bindParam(':operator_id', $currentUser['id']);
        $stmt->bindParam(':registration', $data['registration']);
        $stmt->bindParam(':type', $data['type']);
        $stmt->bindParam(':category', $data['category']);
        $stmt->bindParam(':seats', $data['seats']);
        $yearOfManufacture = $data['year_of_manufacture'] ?? null;
        $stmt->bindParam(':year_of_manufacture', $yearOfManufacture);
        $baseAirport = $data['base_airport'] ?? null;
        $stmt->bindParam(':base_airport', $baseAirport);
        $status = $data['status'] ?? 'available';
        $stmt->bindParam(':status', $status);
        
        $stmt->execute();
        $aircraftId = $conn->lastInsertId();
        
        http_response_code(201);
        echo json_encode([
            'success' => true,
            'message' => 'Aircraft added successfully',
            'aircraft_id' => $aircraftId
        ]);
        
    } catch(PDOException $e) {
        if ($e->getCode() == 23000) { // Duplicate entry
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Aircraft registration already exists']);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
        }
    }
    
    exit;
}

/**
 * PUT - Update aircraft
 */
if ($method === 'PUT') {
    $auth->requireRole('operator');
    
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Aircraft ID required']);
        exit;
    }
    
    $aircraftId = $_GET['id'];
    $data = json_decode(file_get_contents("php://input"), true);
    
    // Verify ownership
    $checkQuery = "SELECT operator_id FROM aircraft WHERE id = :id";
    $checkStmt = $conn->prepare($checkQuery);
    $checkStmt->bindParam(':id', $aircraftId);
    $checkStmt->execute();
    $aircraft = $checkStmt->fetch();
    
    if (!$aircraft || $aircraft['operator_id'] != $currentUser['id']) {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Access denied']);
        exit;
    }
    
    // Build update query dynamically
    $fields = [];
    $params = [':id' => $aircraftId];
    
    $allowedFields = ['type', 'category', 'seats', 'year_of_manufacture', 'base_airport', 'status'];
    foreach ($allowedFields as $field) {
        if (isset($data[$field])) {
            $fields[] = "$field = :$field";
            $params[":$field"] = $data[$field];
        }
    }
    
    if (empty($fields)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'No fields to update']);
        exit;
    }
    
    $query = "UPDATE aircraft SET " . implode(", ", $fields) . " WHERE id = :id";
    $stmt = $conn->prepare($query);
    
    foreach ($params as $key => $value) {
        $stmt->bindValue($key, $value);
    }
    
    $stmt->execute();
    
    echo json_encode(['success' => true, 'message' => 'Aircraft updated successfully']);
    exit;
}

/**
 * DELETE - Delete aircraft
 */
if ($method === 'DELETE') {
    $auth->requireRole('operator');
    
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Aircraft ID required']);
        exit;
    }
    
    $aircraftId = $_GET['id'];
    
    // Verify ownership
    $checkQuery = "SELECT operator_id FROM aircraft WHERE id = :id";
    $checkStmt = $conn->prepare($checkQuery);
    $checkStmt->bindParam(':id', $aircraftId);
    $checkStmt->execute();
    $aircraft = $checkStmt->fetch();
    
    if (!$aircraft || $aircraft['operator_id'] != $currentUser['id']) {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Access denied']);
        exit;
    }
    
    // Check if aircraft has quotes
    $quotesQuery = "SELECT COUNT(*) as quote_count FROM quotes WHERE aircraft_id = :id";
    $quotesStmt = $conn->prepare($quotesQuery);
    $quotesStmt->bindParam(':id', $aircraftId);
    $quotesStmt->execute();
    $quoteCheck = $quotesStmt->fetch();
    
    if ($quoteCheck['quote_count'] > 0) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Cannot delete aircraft with existing quotes. Set status to inactive instead.'
        ]);
        exit;
    }
    
    $query = "DELETE FROM aircraft WHERE id = :id";
    $stmt = $conn->prepare($query);
    $stmt->bindParam(':id', $aircraftId);
    $stmt->execute();
    
    echo json_encode(['success' => true, 'message' => 'Aircraft deleted successfully']);
    exit;
}

http_response_code(405);
echo json_encode(['success' => false, 'message' => 'Method not allowed']);
?>
