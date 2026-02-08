<?php
/**
 * PrefAero Quotes API Endpoint
 * 
 * Handles CRUD operations for quotes
 * 
 * GET  /api/endpoints/quotes.php              - List quotes
 * GET  /api/endpoints/quotes.php?id=123       - Get single quote
 * POST /api/endpoints/quotes.php              - Create quote (operator)
 * PUT  /api/endpoints/quotes.php?id=123       - Update quote status
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS');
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
 * GET - List quotes or get single quote
 */
if ($method === 'GET') {
    
    // Get single quote by ID
    if (isset($_GET['id'])) {
        $quoteId = $_GET['id'];
        
        $query = "SELECT q.*, 
                  a.registration, a.type as aircraft_type, a.category, a.seats,
                  u.company_name as operator_name, u.email as operator_email,
                  e.trip_type, e.passengers as enquiry_passengers
                  FROM quotes q
                  JOIN aircraft a ON q.aircraft_id = a.id
                  JOIN users u ON q.operator_id = u.id
                  JOIN enquiries e ON q.enquiry_id = e.id
                  WHERE q.id = :quote_id";
        
        // Restrict access based on role
        if ($currentUser['role'] === 'customer') {
            $query .= " AND e.user_id = :user_id";
        } elseif ($currentUser['role'] === 'operator') {
            $query .= " AND q.operator_id = :user_id";
        }
        
        $stmt = $conn->prepare($query);
        $stmt->bindParam(':quote_id', $quoteId);
        
        if ($currentUser['role'] !== 'admin') {
            $stmt->bindParam(':user_id', $currentUser['id']);
        }
        
        $stmt->execute();
        $quote = $stmt->fetch();
        
        if (!$quote) {
            http_response_code(404);
            echo json_encode(['success' => false, 'message' => 'Quote not found']);
            exit;
        }

        // Attach quote images (id + sort_order); frontend builds URLs from id
        $imgStmt = $conn->prepare("SELECT id, sort_order FROM quote_images WHERE quote_id = ? ORDER BY sort_order ASC");
        $imgStmt->execute([$quote['id']]);
        $quote['images'] = $imgStmt->fetchAll();
        $quote['primary_image_id'] = isset($quote['images'][0]) ? (int) $quote['images'][0]['id'] : null;
        
        echo json_encode(['success' => true, 'quote' => $quote]);
        exit;
    }
    
    // List quotes: include primary_image_id for thumbnail
    $query = "SELECT q.*, 
              a.registration, a.type as aircraft_type, a.category,
              u.company_name as operator_name,
              e.trip_type, e.status as enquiry_status,
              (SELECT id FROM quote_images WHERE quote_id = q.id ORDER BY sort_order ASC LIMIT 1) AS primary_image_id
              FROM quotes q
              JOIN aircraft a ON q.aircraft_id = a.id
              JOIN users u ON q.operator_id = u.id
              JOIN enquiries e ON q.enquiry_id = e.id";
    
    $whereConditions = [];
    $params = [];
    
    // Filter by user role
    if ($currentUser['role'] === 'customer') {
        $whereConditions[] = "e.user_id = :user_id";
        $params[':user_id'] = $currentUser['id'];
    } elseif ($currentUser['role'] === 'operator') {
        $whereConditions[] = "q.operator_id = :user_id";
        $params[':user_id'] = $currentUser['id'];
    }
    
    // Filter by enquiry_id if provided
    if (isset($_GET['enquiry_id'])) {
        $whereConditions[] = "q.enquiry_id = :enquiry_id";
        $params[':enquiry_id'] = $_GET['enquiry_id'];
    }
    
    // Filter by status if provided
    if (isset($_GET['status'])) {
        $whereConditions[] = "q.status = :status";
        $params[':status'] = $_GET['status'];
    }
    
    if (!empty($whereConditions)) {
        $query .= " WHERE " . implode(" AND ", $whereConditions);
    }
    
    $query .= " ORDER BY q.created_at DESC";
    
    $stmt = $conn->prepare($query);
    foreach ($params as $key => $value) {
        $stmt->bindValue($key, $value);
    }
    
    $stmt->execute();
    $quotes = $stmt->fetchAll();
    foreach ($quotes as &$q) {
        $q['primary_image_id'] = isset($q['primary_image_id']) ? (int) $q['primary_image_id'] : null;
    }
    unset($q);
    
    echo json_encode(['success' => true, 'quotes' => $quotes]);
    exit;
}

/**
 * POST - Create new quote (operators only)
 */
if ($method === 'POST') {
    $auth->requireRole('operator');
    
    $data = json_decode(file_get_contents("php://input"), true);
    
    // Validate required fields
    $required = ['enquiry_id', 'aircraft_id', 'total_price'];
    foreach ($required as $field) {
        if (!isset($data[$field])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => ucfirst($field) . ' is required']);
            exit;
        }
    }
    
    // Verify aircraft belongs to operator
    $checkQuery = "SELECT id FROM aircraft WHERE id = :aircraft_id AND operator_id = :operator_id";
    $checkStmt = $conn->prepare($checkQuery);
    $checkStmt->bindParam(':aircraft_id', $data['aircraft_id']);
    $checkStmt->bindParam(':operator_id', $currentUser['id']);
    $checkStmt->execute();
    
    if (!$checkStmt->fetch()) {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Aircraft not found or access denied']);
        exit;
    }
    
    // Check if operator already quoted on this enquiry
    $duplicateQuery = "SELECT id FROM quotes WHERE enquiry_id = :enquiry_id AND operator_id = :operator_id";
    $duplicateStmt = $conn->prepare($duplicateQuery);
    $duplicateStmt->bindParam(':enquiry_id', $data['enquiry_id']);
    $duplicateStmt->bindParam(':operator_id', $currentUser['id']);
    $duplicateStmt->execute();
    
    if ($duplicateStmt->fetch()) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'You have already submitted a quote for this enquiry']);
        exit;
    }
    
    try {
        // Calculate valid_until (default 48 hours from now)
        $validHours = 48;
        $validUntil = date('Y-m-d H:i:s', strtotime("+{$validHours} hours"));
        
        // Insert quote
        $query = "INSERT INTO quotes (enquiry_id, operator_id, aircraft_id, total_price, currency,
                  flight_cost, fuel_cost, airport_fees, crew_cost, estimated_flight_time,
                  commission_percent, status, valid_until, operator_notes) 
                  VALUES (:enquiry_id, :operator_id, :aircraft_id, :total_price, :currency,
                  :flight_cost, :fuel_cost, :airport_fees, :crew_cost, :estimated_flight_time,
                  :commission_percent, 'submitted', :valid_until, :operator_notes)";
        
        $stmt = $conn->prepare($query);
        $stmt->bindParam(':enquiry_id', $data['enquiry_id']);
        $stmt->bindParam(':operator_id', $currentUser['id']);
        $stmt->bindParam(':aircraft_id', $data['aircraft_id']);
        $stmt->bindParam(':total_price', $data['total_price']);
        $currency = $data['currency'] ?? 'GBP';
        $stmt->bindParam(':currency', $currency);
        $flightCost = $data['flight_cost'] ?? null;
        $stmt->bindParam(':flight_cost', $flightCost);
        $fuelCost = $data['fuel_cost'] ?? null;
        $stmt->bindParam(':fuel_cost', $fuelCost);
        $airportFees = $data['airport_fees'] ?? null;
        $stmt->bindParam(':airport_fees', $airportFees);
        $crewCost = $data['crew_cost'] ?? null;
        $stmt->bindParam(':crew_cost', $crewCost);
        $estimatedFlightTime = $data['estimated_flight_time'] ?? null;
        $stmt->bindParam(':estimated_flight_time', $estimatedFlightTime);
        $commissionPercent = $data['commission_percent'] ?? 10.00;
        $stmt->bindParam(':commission_percent', $commissionPercent);
        $stmt->bindParam(':valid_until', $validUntil);
        $operatorNotes = $data['operator_notes'] ?? null;
        $stmt->bindParam(':operator_notes', $operatorNotes);
        
        $stmt->execute();
        $quoteId = $conn->lastInsertId();
        
        // Update enquiry status to quotes_received if still pending
        $updateEnquiryQuery = "UPDATE enquiries SET status = 'quotes_received' 
                              WHERE id = :enquiry_id AND status = 'pending'";
        $updateEnquiryStmt = $conn->prepare($updateEnquiryQuery);
        $updateEnquiryStmt->bindParam(':enquiry_id', $data['enquiry_id']);
        $updateEnquiryStmt->execute();
        
        http_response_code(201);
        echo json_encode([
            'success' => true,
            'message' => 'Quote submitted successfully',
            'quote_id' => $quoteId
        ]);
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
    }
    
    exit;
}

/**
 * PUT - Update quote status
 */
if ($method === 'PUT') {
    
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Quote ID required']);
        exit;
    }
    
    $quoteId = $_GET['id'];
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!isset($data['status'])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Status is required']);
        exit;
    }
    
    // Get quote details to verify access
    $checkQuery = "SELECT q.*, e.user_id as customer_id 
                   FROM quotes q 
                   JOIN enquiries e ON q.enquiry_id = e.id 
                   WHERE q.id = :quote_id";
    $checkStmt = $conn->prepare($checkQuery);
    $checkStmt->bindParam(':quote_id', $quoteId);
    $checkStmt->execute();
    $quote = $checkStmt->fetch();
    
    if (!$quote) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Quote not found']);
        exit;
    }
    
    // Verify access based on role and action
    $newStatus = $data['status'];
    
    if ($newStatus === 'accepted') {
        // Only customer who owns the enquiry can accept
        if ($currentUser['role'] !== 'customer' || $quote['customer_id'] != $currentUser['id']) {
            http_response_code(403);
            echo json_encode(['success' => false, 'message' => 'Only the enquiry owner can accept quotes']);
            exit;
        }
        
        // Accept this quote and decline others for same enquiry
        try {
            $conn->beginTransaction();
            
            // Update this quote to accepted
            $acceptQuery = "UPDATE quotes SET status = 'accepted' WHERE id = :quote_id";
            $acceptStmt = $conn->prepare($acceptQuery);
            $acceptStmt->bindParam(':quote_id', $quoteId);
            $acceptStmt->execute();
            
            // Decline other quotes for same enquiry
            $declineQuery = "UPDATE quotes SET status = 'declined' 
                           WHERE enquiry_id = :enquiry_id AND id != :quote_id AND status = 'submitted'";
            $declineStmt = $conn->prepare($declineQuery);
            $declineStmt->bindParam(':enquiry_id', $quote['enquiry_id']);
            $declineStmt->bindParam(':quote_id', $quoteId);
            $declineStmt->execute();
            
            // Update enquiry status to booked
            $bookEnquiryQuery = "UPDATE enquiries SET status = 'booked' WHERE id = :enquiry_id";
            $bookEnquiryStmt = $conn->prepare($bookEnquiryQuery);
            $bookEnquiryStmt->bindParam(':enquiry_id', $quote['enquiry_id']);
            $bookEnquiryStmt->execute();
            
            // Create booking record
            $commissionAmount = $quote['total_price'] * ($quote['commission_percent'] / 100);
            
            // Get flight date from first leg
            $legQuery = "SELECT flight_date FROM enquiry_legs WHERE enquiry_id = :enquiry_id ORDER BY leg_number LIMIT 1";
            $legStmt = $conn->prepare($legQuery);
            $legStmt->bindParam(':enquiry_id', $quote['enquiry_id']);
            $legStmt->execute();
            $leg = $legStmt->fetch();
            $flightDate = $leg['flight_date'];
            
            $bookingQuery = "INSERT INTO bookings (quote_id, customer_id, operator_id, total_price, 
                           currency, commission_amount, flight_date, booking_status, payment_status)
                           VALUES (:quote_id, :customer_id, :operator_id, :total_price, 
                           :currency, :commission_amount, :flight_date, 'confirmed', 'pending')";
            $bookingStmt = $conn->prepare($bookingQuery);
            $bookingStmt->bindParam(':quote_id', $quoteId);
            $bookingStmt->bindParam(':customer_id', $quote['customer_id']);
            $bookingStmt->bindParam(':operator_id', $quote['operator_id']);
            $bookingStmt->bindParam(':total_price', $quote['total_price']);
            $bookingStmt->bindParam(':currency', $quote['currency']);
            $bookingStmt->bindParam(':commission_amount', $commissionAmount);
            $bookingStmt->bindParam(':flight_date', $flightDate);
            $bookingStmt->execute();
            
            $bookingId = $conn->lastInsertId();
            
            // Create commission payment record
            $commissionQuery = "INSERT INTO commission_payments (booking_id, operator_id, 
                              commission_amount, currency, payment_status)
                              VALUES (:booking_id, :operator_id, :commission_amount, :currency, 'pending')";
            $commissionStmt = $conn->prepare($commissionQuery);
            $commissionStmt->bindParam(':booking_id', $bookingId);
            $commissionStmt->bindParam(':operator_id', $quote['operator_id']);
            $commissionStmt->bindParam(':commission_amount', $commissionAmount);
            $commissionStmt->bindParam(':currency', $quote['currency']);
            $commissionStmt->execute();
            
            $conn->commit();
            
            echo json_encode([
                'success' => true,
                'message' => 'Quote accepted and booking created',
                'booking_id' => $bookingId
            ]);
            exit;
            
        } catch(PDOException $e) {
            $conn->rollBack();
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
            exit;
        }
    }
    
    // For other status updates, just update the quote
    $updateQuery = "UPDATE quotes SET status = :status WHERE id = :quote_id";
    $updateStmt = $conn->prepare($updateQuery);
    $updateStmt->bindParam(':status', $newStatus);
    $updateStmt->bindParam(':quote_id', $quoteId);
    $updateStmt->execute();
    
    echo json_encode(['success' => true, 'message' => 'Quote updated successfully']);
    exit;
}

http_response_code(405);
echo json_encode(['success' => false, 'message' => 'Method not allowed']);
?>
