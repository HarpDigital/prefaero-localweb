-- ============================================================================
-- PrefAero Database Schema
-- MySQL 8.x Compatible
-- Production-Safe for Shared Hosting
-- ============================================================================
-- 
-- This schema supports a three-sided marketplace:
-- - Customers: Request charter flights
-- - Operators: Submit quotes on enquiries
-- - Admins: Manage the platform
--
-- Created: 2026-02-07
-- ============================================================================

-- Drop existing tables (in reverse order of dependencies)
DROP TABLE IF EXISTS commission_payments;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS quote_images;
DROP TABLE IF EXISTS quotes;
DROP TABLE IF EXISTS aircraft;
DROP TABLE IF EXISTS enquiry_legs;
DROP TABLE IF EXISTS enquiries;
DROP TABLE IF EXISTS user_settings;
DROP TABLE IF EXISTS platform_settings;
DROP TABLE IF EXISTS users;

-- ============================================================================
-- TABLE: users
-- Purpose: All platform users (customers, operators, admins)
-- ============================================================================
CREATE TABLE users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('customer', 'operator', 'admin') NOT NULL DEFAULT 'customer',
    
    -- Personal Information
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    
    -- Operator-Specific Fields (NULL for customers/admins)
    company_name VARCHAR(255),
    aoc_number VARCHAR(50),
    company_description TEXT,
    
    -- Account Status
    status ENUM('active', 'pending', 'suspended', 'inactive') NOT NULL DEFAULT 'active',
    
    -- Timestamps
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Indexes
    INDEX idx_role (role),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: enquiries
-- Purpose: Flight requests submitted by customers
-- ============================================================================
CREATE TABLE enquiries (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    
    -- Trip Information
    trip_type ENUM('one-way', 'return', 'multi-leg') NOT NULL DEFAULT 'one-way',
    passengers INT UNSIGNED NOT NULL,
    notes TEXT,
    
    -- Status Tracking
    status ENUM('pending', 'quotes_received', 'booked', 'expired', 'cancelled') NOT NULL DEFAULT 'pending',
    
    -- Timestamps
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT,
    
    -- Indexes
    INDEX idx_user_id (user_id),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: enquiry_legs
-- Purpose: Individual flight segments (supports multi-leg trips)
-- ============================================================================
CREATE TABLE enquiry_legs (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    enquiry_id INT UNSIGNED NOT NULL,
    
    -- Leg Information
    leg_number TINYINT UNSIGNED NOT NULL,
    from_airport VARCHAR(255) NOT NULL,
    to_airport VARCHAR(255) NOT NULL,
    flight_date DATE NOT NULL,
    preferred_time TIME,
    passengers INT UNSIGNED NOT NULL,
    
    -- Timestamps
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    FOREIGN KEY (enquiry_id) REFERENCES enquiries(id) ON DELETE CASCADE,
    
    -- Indexes
    INDEX idx_enquiry_id (enquiry_id),
    INDEX idx_flight_date (flight_date),
    
    -- Unique constraint: one leg number per enquiry
    UNIQUE KEY unique_enquiry_leg (enquiry_id, leg_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: aircraft
-- Purpose: Operator fleet inventory
-- ============================================================================
CREATE TABLE aircraft (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    operator_id INT UNSIGNED NOT NULL,
    
    -- Aircraft Details
    registration VARCHAR(20) NOT NULL UNIQUE,
    type VARCHAR(100) NOT NULL,
    category ENUM(
        'Very Light Jet',
        'Light Jet',
        'Midsize Jet',
        'Super-Midsize Jet',
        'Large Jet',
        'VIP Airliner',
        'Single-Engine Turboprop',
        'Twin-Engine Turboprop',
        'Single-Engine Helicopter',
        'Twin-Engine Helicopter'
    ) NOT NULL,
    seats INT UNSIGNED NOT NULL,
    year_of_manufacture YEAR,
    base_airport VARCHAR(100),
    
    -- Availability Status
    status ENUM('available', 'maintenance', 'chartered', 'inactive') NOT NULL DEFAULT 'available',
    
    -- Timestamps
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    FOREIGN KEY (operator_id) REFERENCES users(id) ON DELETE RESTRICT,
    
    -- Indexes
    INDEX idx_operator_id (operator_id),
    INDEX idx_category (category),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: quotes
-- Purpose: Operator quotes submitted in response to enquiries
-- ============================================================================
CREATE TABLE quotes (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    enquiry_id INT UNSIGNED NOT NULL,
    operator_id INT UNSIGNED NOT NULL,
    aircraft_id INT UNSIGNED NOT NULL,
    
    -- Pricing Information
    total_price DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'GBP',
    
    -- Price Breakdown (optional but recommended)
    flight_cost DECIMAL(10, 2),
    fuel_cost DECIMAL(10, 2),
    airport_fees DECIMAL(10, 2),
    crew_cost DECIMAL(10, 2),
    
    -- Flight Details
    estimated_flight_time VARCHAR(20),
    
    -- Commission
    commission_percent DECIMAL(5, 2) NOT NULL DEFAULT 10.00,
    
    -- Quote Status
    status ENUM('submitted', 'accepted', 'declined', 'expired') NOT NULL DEFAULT 'submitted',
    valid_until DATETIME NOT NULL,
    
    -- Additional Information
    operator_notes TEXT,
    
    -- Timestamps
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    FOREIGN KEY (enquiry_id) REFERENCES enquiries(id) ON DELETE RESTRICT,
    FOREIGN KEY (operator_id) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (aircraft_id) REFERENCES aircraft(id) ON DELETE RESTRICT,
    
    -- Indexes
    INDEX idx_enquiry_id (enquiry_id),
    INDEX idx_operator_id (operator_id),
    INDEX idx_status (status),
    INDEX idx_valid_until (valid_until),
    INDEX idx_created_at (created_at),
    
    -- Prevent duplicate quotes: one quote per operator per enquiry
    UNIQUE KEY unique_operator_enquiry (enquiry_id, operator_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: quote_images
-- Purpose: Aircraft images uploaded by operators for each quote (max 10 per quote)
-- ============================================================================
CREATE TABLE quote_images (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    quote_id INT UNSIGNED NOT NULL,
    file_path VARCHAR(512) NOT NULL,
    sort_order TINYINT UNSIGNED NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (quote_id) REFERENCES quotes(id) ON DELETE CASCADE,
    INDEX idx_quote_id (quote_id),
    INDEX idx_quote_sort (quote_id, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: bookings
-- Purpose: Accepted quotes that become confirmed bookings
-- ============================================================================
CREATE TABLE bookings (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    quote_id INT UNSIGNED NOT NULL,
    customer_id INT UNSIGNED NOT NULL,
    operator_id INT UNSIGNED NOT NULL,
    
    -- Booking Details (snapshot from quote at time of acceptance)
    total_price DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'GBP',
    commission_amount DECIMAL(10, 2) NOT NULL,
    flight_date DATE NOT NULL,
    
    -- Booking Status
    booking_status ENUM('confirmed', 'completed', 'cancelled') NOT NULL DEFAULT 'confirmed',
    payment_status ENUM('pending', 'paid', 'refunded') NOT NULL DEFAULT 'pending',
    
    -- Timestamps
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    FOREIGN KEY (quote_id) REFERENCES quotes(id) ON DELETE RESTRICT,
    FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (operator_id) REFERENCES users(id) ON DELETE RESTRICT,
    
    -- Indexes
    INDEX idx_customer_id (customer_id),
    INDEX idx_operator_id (operator_id),
    INDEX idx_booking_status (booking_status),
    INDEX idx_payment_status (payment_status),
    INDEX idx_flight_date (flight_date),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: commission_payments
-- Purpose: Track commission payments from operators to platform
-- ============================================================================
CREATE TABLE commission_payments (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    booking_id INT UNSIGNED NOT NULL,
    operator_id INT UNSIGNED NOT NULL,
    
    -- Payment Details
    commission_amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'GBP',
    payment_status ENUM('pending', 'paid', 'overdue', 'waived') NOT NULL DEFAULT 'pending',
    payment_date DATE,
    
    -- Notes
    notes TEXT,
    
    -- Timestamps
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE RESTRICT,
    FOREIGN KEY (operator_id) REFERENCES users(id) ON DELETE RESTRICT,
    
    -- Indexes
    INDEX idx_booking_id (booking_id),
    INDEX idx_operator_id (operator_id),
    INDEX idx_payment_status (payment_status),
    INDEX idx_payment_date (payment_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: user_settings
-- Purpose: User notification preferences and settings
-- ============================================================================
CREATE TABLE user_settings (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL UNIQUE,
    
    -- Notification Preferences
    notify_new_quotes TINYINT(1) NOT NULL DEFAULT 1,
    notify_quote_expiry TINYINT(1) NOT NULL DEFAULT 1,
    notify_booking_confirmation TINYINT(1) NOT NULL DEFAULT 1,
    notify_marketing TINYINT(1) NOT NULL DEFAULT 0,
    
    -- Timestamps
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign Keys
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    
    -- Indexes
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TABLE: platform_settings
-- Purpose: Global platform configuration (single row)
-- ============================================================================
CREATE TABLE platform_settings (
    id INT UNSIGNED PRIMARY KEY DEFAULT 1,
    
    -- Platform Configuration
    platform_name VARCHAR(100) NOT NULL DEFAULT 'PrefAero',
    support_email VARCHAR(255) NOT NULL DEFAULT 'support@prefaero.com',
    
    -- Business Rules
    quote_expiry_hours INT UNSIGNED NOT NULL DEFAULT 48,
    max_quotes_per_enquiry INT UNSIGNED NOT NULL DEFAULT 10,
    platform_commission_percent DECIMAL(5, 2) NOT NULL DEFAULT 10.00,
    payment_processing_fee_percent DECIMAL(5, 2) NOT NULL DEFAULT 2.50,
    
    -- Timestamps
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Ensure only one row exists
    CHECK (id = 1)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- Insert default platform settings
-- ============================================================================
INSERT INTO platform_settings (id, platform_name, support_email) 
VALUES (1, 'PrefAero', 'support@prefaero.com');

-- ============================================================================
-- Schema Complete
-- ============================================================================
-- Total Tables: 9
-- - users (authentication and profiles)
-- - enquiries (customer flight requests)
-- - enquiry_legs (flight segments)
-- - aircraft (operator fleet)
-- - quotes (operator quotes)
-- - bookings (confirmed flights)
-- - commission_payments (financial tracking)
-- - user_settings (preferences)
-- - platform_settings (global config)
-- ============================================================================
