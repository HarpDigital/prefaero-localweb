<?php
/**
 * PrefAero Bookings API Endpoint
 * 
 * Handles operations for bookings
 * 
 * GET  /api/endpoints/bookings.php         - List bookings
 * GET  /api/endpoints/bookings.php?id=123  - Get single booking
 * PUT  /api/endpoints/bookings.php?id=123  - Update booking status
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, PUT, OPTIONS');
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
 * GET - List bookings or get single booking
 */
if ($method === 'GET') {
    
    // Get single booking by ID
    if (isset($_GET['id'])) {
        $bookingId = $_GET['id'];
        
        $query = "SELECT b.*, 
                  c.first_name as customer_first_name, c.last_name as customer_last_name, c.email as customer_email,
                  o.company_name as operator_name, o.email as operator_email,
                  q.aircraft_id, a.registration, a.type as aircraft_type, a.category,
                  e.trip_type
                  FROM bookings b
                  JOIN users c ON b.customer_id = c.id
                  JOIN users o ON b.operator_id = o.id
                  JOIN quotes q ON b.quote_id = q.id
                  JOIN aircraft a ON q.aircraft_id = a.id
                  JOIN enquiries e ON q.enquiry_id = e.id
                  WHERE b.id = :booking_id";
        
        // Restrict access based on role
        if ($currentUser['role'] === 'customer') {
            $query .= " AND b.customer_id = :user_id";
        } elseif ($currentUser['role'] === 'operator') {
            $query .= " AND b.operator_id = :user_id";
        }
        
        $stmt = $conn->prepare($query);
        $stmt->bindParam(':booking_id', $bookingId);
        
        if ($currentUser['role'] !== 'admin') {
            $stmt->bindParam(':user_id', $currentUser['id']);
        }
        
        $stmt->execute();
        $booking = $stmt->fetch();
        
        if (!$booking) {
            http_response_code(404);
            echo json_encode(['success' => false, 'message' => 'Booking not found']);
            exit;
        }
        
        // Get enquiry legs
        $legsQuery = "SELECT el.* FROM enquiry_legs el
                     JOIN enquiries e ON el.enquiry_id = e.id
                     JOIN quotes q ON q.enquiry_id = e.id
                     WHERE q.id = :quote_id
                     ORDER BY el.leg_number";
        $legsStmt = $conn->prepare($legsQuery);
        $legsStmt->bindParam(':quote_id', $booking['quote_id']);
        $legsStmt->execute();
        $booking['legs'] = $legsStmt->fetchAll();
        
        // Get commission payment info
        $commissionQuery = "SELECT * FROM commission_payments WHERE booking_id = :booking_id";
        $commissionStmt = $conn->prepare($commissionQuery);
        $commissionStmt->bindParam(':booking_id', $bookingId);
        $commissionStmt->execute();
        $booking['commission'] = $commissionStmt->fetch();
        
        echo json_encode(['success' => true, 'booking' => $booking]);
        exit;
    }
    
    // List bookings
    $query = "SELECT b.*, 
              c.first_name as customer_first_name, c.last_name as customer_last_name,
              o.company_name as operator_name,
              a.registration, a.type as aircraft_type
              FROM bookings b
              JOIN users c ON b.customer_id = c.id
              JOIN users o ON b.operator_id = o.id
              JOIN quotes q ON b.quote_id = q.id
              JOIN aircraft a ON q.aircraft_id = a.id";
    
    $whereConditions = [];
    $params = [];
    
    // Filter by user role
    if ($currentUser['role'] === 'customer') {
        $whereConditions[] = "b.customer_id = :user_id";
        $params[':user_id'] = $currentUser['id'];
    } elseif ($currentUser['role'] === 'operator') {
        $whereConditions[] = "b.operator_id = :user_id";
        $params[':user_id'] = $currentUser['id'];
    }
    
    // Filter by booking_status if provided
    if (isset($_GET['booking_status'])) {
        $whereConditions[] = "b.booking_status = :booking_status";
        $params[':booking_status'] = $_GET['booking_status'];
    }
    
    // Filter by payment_status if provided
    if (isset($_GET['payment_status'])) {
        $whereConditions[] = "b.payment_status = :payment_status";
        $params[':payment_status'] = $_GET['payment_status'];
    }
    
    if (!empty($whereConditions)) {
        $query .= " WHERE " . implode(" AND ", $whereConditions);
    }
    
    $query .= " ORDER BY b.created_at DESC";
    
    $stmt = $conn->prepare($query);
    foreach ($params as $key => $value) {
        $stmt->bindValue($key, $value);
    }
    
    $stmt->execute();
    $bookings = $stmt->fetchAll();
    
    echo json_encode(['success' => true, 'bookings' => $bookings]);
    exit;
}

/**
 * PUT - Update booking status
 */
if ($method === 'PUT') {
    
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Booking ID required']);
        exit;
    }
    
    $bookingId = $_GET['id'];
    $data = json_decode(file_get_contents("php://input"), true);
    
    // Get booking details to verify access
    $checkQuery = "SELECT * FROM bookings WHERE id = :booking_id";
    $checkStmt = $conn->prepare($checkQuery);
    $checkStmt->bindParam(':booking_id', $bookingId);
    $checkStmt->execute();
    $booking = $checkStmt->fetch();
    
    if (!$booking) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Booking not found']);
        exit;
    }
    
    // Verify access based on role
    if ($currentUser['role'] === 'customer' && $booking['customer_id'] != $currentUser['id']) {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Access denied']);
        exit;
    }
    
    if ($currentUser['role'] === 'operator' && $booking['operator_id'] != $currentUser['id']) {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Access denied']);
        exit;
    }
    
    // Build update query
    $fields = [];
    $params = [':id' => $bookingId];
    
    if (isset($data['booking_status'])) {
        $fields[] = "booking_status = :booking_status";
        $params[':booking_status'] = $data['booking_status'];
    }
    
    if (isset($data['payment_status']) && $currentUser['role'] === 'admin') {
        $fields[] = "payment_status = :payment_status";
        $params[':payment_status'] = $data['payment_status'];
    }
    
    if (empty($fields)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'No fields to update']);
        exit;
    }
    
    $query = "UPDATE bookings SET " . implode(", ", $fields) . " WHERE id = :id";
    $stmt = $conn->prepare($query);
    
    foreach ($params as $key => $value) {
        $stmt->bindValue($key, $value);
    }
    
    $stmt->execute();
    
    echo json_encode(['success' => true, 'message' => 'Booking updated successfully']);
    exit;
}

http_response_code(405);
echo json_encode(['success' => false, 'message' => 'Method not allowed']);
?>
