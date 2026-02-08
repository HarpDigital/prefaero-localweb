-- ============================================================================
-- PrefAero Test Data
-- Development and Testing Sample Data
-- ============================================================================
--
-- This file populates the database with test data for development.
-- Includes test users, sample enquiries, aircraft, and quotes.
--
-- SECURITY NOTE: All passwords are hashed using PHP password_hash()
-- Test password for all users: "test"
-- Hash: $2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi
--
-- ============================================================================

-- ============================================================================
-- TEST USERS
-- ============================================================================

-- Admin User
INSERT INTO users (email, password_hash, role, first_name, last_name, phone, status, created_at) VALUES
('harpdigital@outlook.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 'Harp', 'Admin', '+44 7700 900000', 'active', NOW());

-- Test Customers
INSERT INTO users (email, password_hash, role, first_name, last_name, phone, status, created_at) VALUES
('test@customer.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'customer', 'Test', 'Customer', '+44 7700 900001', 'active', NOW()),
('john.smith@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'customer', 'John', 'Smith', '+44 7700 900002', 'active', NOW()),
('emma.wilson@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'customer', 'Emma', 'Wilson', '+44 7700 900003', 'active', NOW());

-- Test Operators
INSERT INTO users (email, password_hash, role, first_name, last_name, phone, company_name, aoc_number, company_description, status, created_at) VALUES
('test@operator.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'operator', 'Test', 'Operator', '+44 7700 900010', 'Test Aviation Ltd', 'UK-AOC-1001', 'Leading provider of private charter services across Europe', 'active', NOW()),
('contact@skyexec.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'operator', 'James', 'Parker', '+44 7700 900011', 'SkyExec Aviation', 'UK-AOC-1002', 'Premium executive charter solutions with 20 years experience', 'active', NOW()),
('bookings@elitejets.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'operator', 'Sarah', 'Mitchell', '+44 7700 900012', 'Elite Jets Limited', 'UK-AOC-1003', 'Luxury private aviation specialists', 'active', NOW()),
('ops@horizonair.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'operator', 'David', 'Brown', '+44 7700 900013', 'Horizon Air Services', 'UK-AOC-1004', 'Reliable charter services with modern fleet', 'pending', NOW());

-- ============================================================================
-- USER SETTINGS (for test users)
-- ============================================================================
INSERT INTO user_settings (user_id, notify_new_quotes, notify_quote_expiry, notify_booking_confirmation, notify_marketing) VALUES
(1, 1, 1, 1, 0), -- Admin
(2, 1, 1, 1, 0), -- Test Customer
(3, 1, 1, 1, 1), -- John Smith
(4, 1, 0, 1, 0), -- Emma Wilson
(5, 1, 1, 1, 0), -- Test Operator
(6, 1, 1, 1, 0), -- SkyExec
(7, 1, 1, 1, 0), -- Elite Jets
(8, 1, 1, 1, 0); -- Horizon Air

-- ============================================================================
-- AIRCRAFT (Operator Fleets)
-- ============================================================================

-- Test Aviation Ltd Fleet
INSERT INTO aircraft (operator_id, registration, type, category, seats, year_of_manufacture, base_airport, status) VALUES
(5, 'G-EXEC1', 'Citation XLS+', 'Light Jet', 8, 2018, 'London Luton', 'available'),
(5, 'G-EXEC2', 'Phenom 300', 'Light Jet', 7, 2020, 'London Luton', 'available'),
(5, 'G-EXEC3', 'King Air 350i', 'Twin-Engine Turboprop', 9, 2019, 'London Luton', 'available');

-- SkyExec Aviation Fleet
INSERT INTO aircraft (operator_id, registration, type, category, seats, year_of_manufacture, base_airport, status) VALUES
(6, 'G-SKYE1', 'Challenger 350', 'Super-Midsize Jet', 9, 2019, 'London Stansted', 'available'),
(6, 'G-SKYE2', 'Citation Latitude', 'Midsize Jet', 8, 2021, 'London Stansted', 'available'),
(6, 'G-SKYE3', 'Global 6000', 'Large Jet', 13, 2017, 'London Stansted', 'maintenance');

-- Elite Jets Limited Fleet
INSERT INTO aircraft (operator_id, registration, type, category, seats, year_of_manufacture, base_airport, status) VALUES
(7, 'G-ELIT1', 'Gulfstream G700', 'Large Jet', 16, 2022, 'London Farnborough', 'available'),
(7, 'G-ELIT2', 'Falcon 2000S', 'Midsize Jet', 10, 2020, 'London Farnborough', 'available'),
(7, 'G-ELIT3', 'AW139', 'Twin-Engine Helicopter', 8, 2021, 'London Battersea', 'available');

-- Horizon Air Services Fleet
INSERT INTO aircraft (operator_id, registration, type, category, seats, year_of_manufacture, base_airport, status) VALUES
(8, 'G-HRZN1', 'Citation Mustang', 'Very Light Jet', 5, 2016, 'Birmingham', 'available'),
(8, 'G-HRZN2', 'Pilatus PC-12', 'Single-Engine Turboprop', 8, 2018, 'Birmingham', 'available');

-- ============================================================================
-- ENQUIRIES (Customer Requests)
-- ============================================================================

-- Enquiry 1: John Smith - London to Nice (One-way)
INSERT INTO enquiries (user_id, trip_type, passengers, notes, status, created_at) VALUES
(3, 'one-way', 6, 'Catering required. Prefer departure after 2pm. Celebrating anniversary.', 'quotes_received', DATE_SUB(NOW(), INTERVAL 2 DAY));
SET @enquiry1_id = LAST_INSERT_ID();

INSERT INTO enquiry_legs (enquiry_id, leg_number, from_airport, to_airport, flight_date, preferred_time, passengers) VALUES
(@enquiry1_id, 1, 'London Luton', 'Nice Cote d\'Azur', DATE_ADD(CURRENT_DATE, INTERVAL 14 DAY), '14:00:00', 6);

-- Enquiry 2: Emma Wilson - London to Geneva (Return)
INSERT INTO enquiries (user_id, trip_type, passengers, notes, status, created_at) VALUES
(4, 'return', 4, 'Business trip. Need WiFi onboard. 2 large ski equipment bags.', 'quotes_received', DATE_SUB(NOW(), INTERVAL 1 DAY));
SET @enquiry2_id = LAST_INSERT_ID();

INSERT INTO enquiry_legs (enquiry_id, leg_number, from_airport, to_airport, flight_date, preferred_time, passengers) VALUES
(@enquiry2_id, 1, 'London Stansted', 'Geneva', DATE_ADD(CURRENT_DATE, INTERVAL 7 DAY), '08:00:00', 4),
(@enquiry2_id, 2, 'Geneva', 'London Stansted', DATE_ADD(CURRENT_DATE, INTERVAL 10 DAY), '16:00:00', 4);

-- Enquiry 3: Test Customer - London to Paris to Monaco (Multi-leg)
INSERT INTO enquiries (user_id, trip_type, passengers, notes, status, created_at) VALUES
(2, 'multi-leg', 8, 'VIP client tour. Require luxury catering and ground transport coordination.', 'pending', NOW());
SET @enquiry3_id = LAST_INSERT_ID();

INSERT INTO enquiry_legs (enquiry_id, leg_number, from_airport, to_airport, flight_date, preferred_time, passengers) VALUES
(@enquiry3_id, 1, 'London Farnborough', 'Paris Le Bourget', DATE_ADD(CURRENT_DATE, INTERVAL 21 DAY), '10:00:00', 8),
(@enquiry3_id, 2, 'Paris Le Bourget', 'Monaco', DATE_ADD(CURRENT_DATE, INTERVAL 22 DAY), '11:00:00', 8),
(@enquiry3_id, 3, 'Monaco', 'London Farnborough', DATE_ADD(CURRENT_DATE, INTERVAL 25 DAY), '15:00:00', 8);

-- Enquiry 4: John Smith - Manchester to Edinburgh (One-way, expired)
INSERT INTO enquiries (user_id, trip_type, passengers, notes, status, created_at) VALUES
(3, 'one-way', 3, 'Urgent business meeting.', 'expired', DATE_SUB(NOW(), INTERVAL 5 DAY));
SET @enquiry4_id = LAST_INSERT_ID();

INSERT INTO enquiry_legs (enquiry_id, leg_number, from_airport, to_airport, flight_date, preferred_time, passengers) VALUES
(@enquiry4_id, 1, 'Manchester', 'Edinburgh', DATE_ADD(CURRENT_DATE, INTERVAL 3 DAY), '07:00:00', 3);

-- ============================================================================
-- QUOTES (Operator Responses)
-- ============================================================================

-- Quotes for Enquiry 1 (London to Nice)
INSERT INTO quotes (enquiry_id, operator_id, aircraft_id, total_price, currency, flight_cost, fuel_cost, airport_fees, crew_cost, estimated_flight_time, commission_percent, status, valid_until, operator_notes, created_at) VALUES
(@enquiry1_id, 5, 1, 8500.00, 'GBP', 6500.00, 1200.00, 500.00, 300.00, '2h 10m', 10.00, 'submitted', DATE_ADD(NOW(), INTERVAL 2 DAY), 'Citation XLS+ available. Includes premium catering and champagne.', DATE_SUB(NOW(), INTERVAL 1 DAY)),
(@enquiry1_id, 6, 5, 9200.00, 'GBP', 7000.00, 1400.00, 500.00, 300.00, '2h 05m', 10.00, 'submitted', DATE_ADD(NOW(), INTERVAL 2 DAY), 'Citation Latitude with spacious cabin. Full catering service included.', DATE_SUB(NOW(), INTERVAL 1 DAY)),
(@enquiry1_id, 7, 8, 10500.00, 'GBP', 8200.00, 1500.00, 500.00, 300.00, '2h 00m', 10.00, 'submitted', DATE_ADD(NOW(), INTERVAL 2 DAY), 'Falcon 2000S - luxury interior with full galley service.', DATE_SUB(NOW(), INTERVAL 1 DAY));

-- Quotes for Enquiry 2 (London to Geneva Return)
INSERT INTO quotes (enquiry_id, operator_id, aircraft_id, total_price, currency, flight_cost, fuel_cost, airport_fees, crew_cost, estimated_flight_time, commission_percent, status, valid_until, operator_notes, created_at) VALUES
(@enquiry2_id, 5, 2, 11000.00, 'GBP', 8500.00, 1600.00, 600.00, 300.00, '1h 30m each', 10.00, 'submitted', DATE_ADD(NOW(), INTERVAL 3 DAY), 'Phenom 300 with WiFi. Ski equipment accommodation confirmed.', NOW()),
(@enquiry2_id, 6, 4, 13500.00, 'GBP', 10500.00, 2000.00, 700.00, 300.00, '1h 25m each', 10.00, 'submitted', DATE_ADD(NOW(), INTERVAL 3 DAY), 'Challenger 350 - spacious cabin, high-speed WiFi available.', NOW());

-- Quotes for Enquiry 4 (Expired)
INSERT INTO quotes (enquiry_id, operator_id, aircraft_id, total_price, currency, flight_cost, fuel_cost, airport_fees, crew_cost, estimated_flight_time, commission_percent, status, valid_until, operator_notes, created_at) VALUES
(@enquiry4_id, 5, 1, 3500.00, 'GBP', 2800.00, 400.00, 200.00, 100.00, '1h 00m', 10.00, 'expired', DATE_SUB(NOW(), INTERVAL 1 DAY), 'Fast turnaround available.', DATE_SUB(NOW(), INTERVAL 4 DAY));

-- ============================================================================
-- BOOKINGS (Accepted Quotes)
-- ============================================================================

-- John Smith accepted a quote for London to Nice
INSERT INTO bookings (quote_id, customer_id, operator_id, total_price, currency, commission_amount, flight_date, booking_status, payment_status, created_at) VALUES
(1, 3, 5, 8500.00, 'GBP', 850.00, DATE_ADD(CURRENT_DATE, INTERVAL 14 DAY), 'confirmed', 'pending', DATE_SUB(NOW(), INTERVAL 12 HOUR));
SET @booking1_id = LAST_INSERT_ID();

-- Update the quote status to accepted
UPDATE quotes SET status = 'accepted', updated_at = NOW() WHERE id = 1;

-- Update the enquiry status to booked
UPDATE enquiries SET status = 'booked', updated_at = NOW() WHERE id = @enquiry1_id;

-- Update other quotes for same enquiry to declined
UPDATE quotes SET status = 'declined', updated_at = NOW() WHERE enquiry_id = @enquiry1_id AND id != 1;

-- ============================================================================
-- COMMISSION PAYMENTS
-- ============================================================================

-- Commission payment for the booking
INSERT INTO commission_payments (booking_id, operator_id, commission_amount, currency, payment_status, notes, created_at) VALUES
(@booking1_id, 5, 850.00, 'GBP', 'pending', 'Payment due within 30 days of flight completion', NOW());

-- ============================================================================
-- Test Data Complete
-- ============================================================================
-- Summary:
-- - 8 Users (1 admin, 3 customers, 4 operators)
-- - 12 Aircraft across 4 operators
-- - 4 Enquiries with varying statuses
-- - 6 Quotes with different operators
-- - 1 Confirmed Booking
-- - 1 Commission Payment record
-- ============================================================================
