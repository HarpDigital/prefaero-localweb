# PrefAero API Documentation

Complete API reference for the PrefAero platform.

---

## Base URL

```
Development: http://localhost:8000
Production: https://yourdomain.com/api
```

---

## Authentication

All protected endpoints require authentication via PHP sessions. Include credentials in requests.

### Login

**Endpoint**: `POST /auth/login.php`

**Request Body**:
```json
{
  "email": "test@customer.com",
  "password": "test",
  "role": "customer"  // Optional, for dev mode only
}
```

**Response**:
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": 2,
    "email": "test@customer.com",
    "role": "customer",
    "name": "Test Customer",
    "company": null
  }
}
```

### Register

**Endpoint**: `POST /auth/register.php`

**Request Body (Customer)**:
```json
{
  "email": "newcustomer@example.com",
  "password": "securepassword",
  "first_name": "John",
  "last_name": "Doe",
  "phone": "+44 7700 900000",
  "role": "customer"
}
```

**Request Body (Operator)**:
```json
{
  "email": "newoperator@example.com",
  "password": "securepassword",
  "first_name": "Jane",
  "last_name": "Smith",
  "phone": "+44 7700 900000",
  "role": "operator",
  "company_name": "Smith Aviation Ltd",
  "aoc_number": "UK-AOC-1234"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Registration successful",
  "user_id": 10,
  "status": "active"
}
```

### Logout

**Endpoint**: `POST /auth/logout.php`

**Response**:
```json
{
  "success": true,
  "message": "Logout successful"
}
```

### Get Current User

**Endpoint**: `GET /auth/me.php`

**Response**:
```json
{
  "success": true,
  "user": {
    "id": 2,
    "email": "test@customer.com",
    "role": "customer",
    "name": "Test Customer"
  }
}
```

---

## Enquiries

### List Enquiries

**Endpoint**: `GET /endpoints/enquiries.php`

**Access**: 
- Customers: See their own enquiries
- Operators: See open enquiries
- Admins: See all enquiries

**Response**:
```json
{
  "success": true,
  "enquiries": [
    {
      "id": 1,
      "user_id": 3,
      "trip_type": "one-way",
      "passengers": 6,
      "notes": "Catering required",
      "status": "quotes_received",
      "created_at": "2024-02-05 10:30:00",
      "quotes_count": 3,
      "first_name": "John",
      "last_name": "Smith",
      "legs": [
        {
          "id": 1,
          "leg_number": 1,
          "from_airport": "London Luton",
          "to_airport": "Nice Cote d'Azur",
          "flight_date": "2024-02-20",
          "preferred_time": "14:00:00",
          "passengers": 6
        }
      ]
    }
  ]
}
```

### Get Single Enquiry

**Endpoint**: `GET /endpoints/enquiries.php?id=1`

**Response**:
```json
{
  "success": true,
  "enquiry": {
    "id": 1,
    "user_id": 3,
    "trip_type": "one-way",
    "passengers": 6,
    "status": "quotes_received",
    "legs": [...],
    "quotes": [...]
  }
}
```

### Create Enquiry

**Endpoint**: `POST /endpoints/enquiries.php`

**Access**: Customers only

**Request Body**:
```json
{
  "trip_type": "one-way",
  "passengers": 6,
  "notes": "Special catering required",
  "legs": [
    {
      "from_airport": "London Luton",
      "to_airport": "Nice Cote d'Azur",
      "flight_date": "2024-03-15",
      "preferred_time": "14:00",
      "passengers": 6
    }
  ]
}
```

**Response**:
```json
{
  "success": true,
  "message": "Enquiry created successfully",
  "enquiry_id": 10
}
```

### Update Enquiry

**Endpoint**: `PUT /endpoints/enquiries.php?id=1`

**Access**: Owner or Admin

**Request Body**:
```json
{
  "status": "cancelled",
  "notes": "Updated notes"
}
```

### Delete Enquiry

**Endpoint**: `DELETE /endpoints/enquiries.php?id=1`

**Access**: Owner or Admin

---

## Quotes

### List Quotes

**Endpoint**: `GET /endpoints/quotes.php`

**Query Parameters**:
- `enquiry_id` - Filter by enquiry
- `status` - Filter by status (submitted, accepted, declined, expired)

**Access**:
- Customers: See quotes on their enquiries
- Operators: See their own quotes
- Admins: See all quotes

**Response**:
```json
{
  "success": true,
  "quotes": [
    {
      "id": 1,
      "enquiry_id": 1,
      "operator_id": 5,
      "aircraft_id": 1,
      "total_price": 8500.00,
      "currency": "GBP",
      "flight_cost": 6500.00,
      "fuel_cost": 1200.00,
      "airport_fees": 500.00,
      "crew_cost": 300.00,
      "estimated_flight_time": "2h 10m",
      "commission_percent": 10.00,
      "status": "submitted",
      "valid_until": "2024-02-10 12:00:00",
      "operator_notes": "Citation XLS+ available",
      "registration": "G-EXEC1",
      "aircraft_type": "Citation XLS+",
      "category": "Light Jet",
      "operator_name": "Test Aviation Ltd"
    }
  ]
}
```

### Get Single Quote

**Endpoint**: `GET /endpoints/quotes.php?id=1`

### Create Quote

**Endpoint**: `POST /endpoints/quotes.php`

**Access**: Operators only

**Request Body**:
```json
{
  "enquiry_id": 1,
  "aircraft_id": 1,
  "total_price": 8500.00,
  "currency": "GBP",
  "flight_cost": 6500.00,
  "fuel_cost": 1200.00,
  "airport_fees": 500.00,
  "crew_cost": 300.00,
  "estimated_flight_time": "2h 10m",
  "commission_percent": 10.00,
  "operator_notes": "Premium catering included"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Quote submitted successfully",
  "quote_id": 15
}
```

### Accept Quote

**Endpoint**: `PUT /endpoints/quotes.php?id=1`

**Access**: Enquiry owner only

**Request Body**:
```json
{
  "status": "accepted"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Quote accepted and booking created",
  "booking_id": 5
}
```

**Note**: Accepting a quote automatically:
- Creates a booking record
- Declines other quotes for the same enquiry
- Updates enquiry status to "booked"
- Creates commission payment record

### Decline Quote

**Endpoint**: `PUT /endpoints/quotes.php?id=1`

**Request Body**:
```json
{
  "status": "declined"
}
```

---

## Aircraft

### List Aircraft

**Endpoint**: `GET /endpoints/aircraft.php`

**Query Parameters**:
- `operator_id` - Filter by operator (admin only)
- `status` - Filter by status
- `category` - Filter by category

**Access**:
- Operators: See their own aircraft
- Admins: See all aircraft
- Customers: See available aircraft

**Response**:
```json
{
  "success": true,
  "aircraft": [
    {
      "id": 1,
      "operator_id": 5,
      "registration": "G-EXEC1",
      "type": "Citation XLS+",
      "category": "Light Jet",
      "seats": 8,
      "year_of_manufacture": 2018,
      "base_airport": "London Luton",
      "status": "available",
      "operator_name": "Test Aviation Ltd"
    }
  ]
}
```

### Get Single Aircraft

**Endpoint**: `GET /endpoints/aircraft.php?id=1`

### Create Aircraft

**Endpoint**: `POST /endpoints/aircraft.php`

**Access**: Operators only

**Request Body**:
```json
{
  "registration": "G-NEW1",
  "type": "Citation Mustang",
  "category": "Very Light Jet",
  "seats": 5,
  "year_of_manufacture": 2020,
  "base_airport": "London Luton",
  "status": "available"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Aircraft added successfully",
  "aircraft_id": 15
}
```

### Update Aircraft

**Endpoint**: `PUT /endpoints/aircraft.php?id=1`

**Access**: Owner only

**Request Body**:
```json
{
  "status": "maintenance",
  "base_airport": "Manchester"
}
```

### Delete Aircraft

**Endpoint**: `DELETE /endpoints/aircraft.php?id=1`

**Access**: Owner only

**Note**: Cannot delete aircraft with existing quotes. Set status to "inactive" instead.

---

## Bookings

### List Bookings

**Endpoint**: `GET /endpoints/bookings.php`

**Query Parameters**:
- `booking_status` - Filter by booking status
- `payment_status` - Filter by payment status

**Access**:
- Customers: See their bookings
- Operators: See bookings for their quotes
- Admins: See all bookings

**Response**:
```json
{
  "success": true,
  "bookings": [
    {
      "id": 1,
      "quote_id": 1,
      "customer_id": 3,
      "operator_id": 5,
      "total_price": 8500.00,
      "currency": "GBP",
      "commission_amount": 850.00,
      "flight_date": "2024-02-20",
      "booking_status": "confirmed",
      "payment_status": "pending",
      "created_at": "2024-02-05 15:30:00",
      "customer_first_name": "John",
      "customer_last_name": "Smith",
      "operator_name": "Test Aviation Ltd",
      "registration": "G-EXEC1",
      "aircraft_type": "Citation XLS+"
    }
  ]
}
```

### Get Single Booking

**Endpoint**: `GET /endpoints/bookings.php?id=1`

**Response** includes full details with legs and commission info:
```json
{
  "success": true,
  "booking": {
    "id": 1,
    "legs": [...],
    "commission": {
      "commission_amount": 850.00,
      "payment_status": "pending"
    }
  }
}
```

### Update Booking

**Endpoint**: `PUT /endpoints/bookings.php?id=1`

**Access**: Customer, Operator, or Admin

**Request Body**:
```json
{
  "booking_status": "completed",
  "payment_status": "paid"  // Admin only
}
```

---

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

**Common HTTP Status Codes**:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (not logged in)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `405` - Method Not Allowed
- `500` - Internal Server Error

---

## Rate Limiting

Currently no rate limiting is implemented. For production, consider adding rate limiting to prevent abuse.

---

## Pagination

Currently, all list endpoints return all matching records. For production with large datasets, consider adding pagination:

```
GET /endpoints/enquiries.php?page=1&per_page=20
```

---

## Field Validations

### Enquiries
- `trip_type`: Required, one of: one-way, return, multi-leg
- `passengers`: Required, integer 1-19
- `legs`: Required, array with at least 1 leg
- `legs[].from_airport`: Required, string
- `legs[].to_airport`: Required, string
- `legs[].flight_date`: Required, date format YYYY-MM-DD
- `legs[].passengers`: Required, integer 1-19

### Quotes
- `enquiry_id`: Required, exists in database
- `aircraft_id`: Required, must belong to operator
- `total_price`: Required, decimal
- `commission_percent`: Optional, default 10.00
- One operator can only submit one quote per enquiry

### Aircraft
- `registration`: Required, unique (e.g., "G-EXEC1")
- `type`: Required, string (e.g., "Citation XLS+")
- `category`: Required, valid aircraft category
- `seats`: Required, integer 1-50

---

## Examples

### Complete Flow: Customer Books a Flight

1. **Customer registers**:
```bash
curl -X POST http://localhost:8000/auth/register.php \
  -H "Content-Type: application/json" \
  -d '{"email":"customer@example.com","password":"password123","first_name":"John","last_name":"Doe","role":"customer"}'
```

2. **Customer logs in**:
```bash
curl -X POST http://localhost:8000/auth/login.php \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"email":"customer@example.com","password":"password123"}'
```

3. **Customer creates enquiry**:
```bash
curl -X POST http://localhost:8000/endpoints/enquiries.php \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"trip_type":"one-way","passengers":6,"legs":[{"from_airport":"London","to_airport":"Paris","flight_date":"2024-03-15","passengers":6}]}'
```

4. **Operator views enquiry and submits quote**:
```bash
curl -X POST http://localhost:8000/endpoints/quotes.php \
  -H "Content-Type: application/json" \
  -b operator-cookies.txt \
  -d '{"enquiry_id":1,"aircraft_id":1,"total_price":8500.00,"estimated_flight_time":"1h 15m"}'
```

5. **Customer accepts quote**:
```bash
curl -X PUT http://localhost:8000/endpoints/quotes.php?id=1 \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"status":"accepted"}'
```

6. **Booking is created automatically**

---

## Testing

Use the provided test data to explore the API:

**Test Credentials** (password: "test" for all):
- Customer: test@customer.com
- Operator: test@operator.com
- Admin: harpdigital@outlook.com

Or use dev mode with username "test" and password "test".

---

## Support

For issues or questions, refer to SETUP.md or check the source code comments.
