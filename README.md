# PrefAero - Private Aviation Quote Comparison Platform

A modern web platform connecting customers seeking private charter flights with licensed aircraft operators through competitive quoting.

---

## 🚀 Features

### For Customers
- 🛫 Submit flight enquiries (one-way, return, multi-leg)
- 💰 Receive competitive quotes from multiple operators
- 📊 Compare prices, aircraft, and operators
- ✅ Accept quotes and create bookings
- 📱 Track enquiries and bookings in real-time

### For Operators
- 📢 View open charter enquiries
- ✈️ Manage aircraft fleet inventory
- 💵 Submit competitive quotes
- 📈 Track quote acceptance rates
- 🔔 Receive notifications for new enquiries

### For Administrators
- 👥 Manage users (customers and operators)
- 📊 View platform analytics and reports
- ⚙️ Configure platform settings
- 💳 Track commission payments
- 🛡️ Approve/suspend operators

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 16 with App Router
- **UI**: React 19 with TypeScript
- **Styling**: Tailwind CSS
- **Components**: Radix UI + shadcn/ui
- **Forms**: React Hook Form + Zod

### Backend
- **Language**: PHP 8.x
- **Database**: MySQL 8.x
- **API**: RESTful with PDO
- **Authentication**: Session-based with secure password hashing

### Hosting
- **Compatible with**: Shared hosting, VPS, dedicated servers
- **Requirements**: PHP 7.4+, MySQL 8.x

---

## 📋 Quick Start

### 1. Prerequisites

```bash
# Required
- PHP 7.4+ (8.x recommended)
- MySQL 8.x
- Node.js 18+
- npm or pnpm

# Optional
- Apache or Nginx (or use PHP built-in server)
```

### 2. Database Setup

```bash
# Create database
mysql -u root -p
CREATE DATABASE prefaero CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE prefaero;

# Import schema
source database/schema.sql;

# Import test data (optional)
source database/test-data.sql;
```

### 3. Backend Configuration

```bash
# Configure database credentials
Edit api/config/config.php:
- DB_HOST, DB_NAME, DB_USER, DB_PASS

# Start PHP server (development)
cd api
php -S localhost:8000
```

### 4. Frontend Setup

```bash
# Install dependencies
npm install

# Configure API URL
Create .env.local:
NEXT_PUBLIC_API_URL=http://localhost:8000

# Start development server
npm run dev
```

### 5. Access the Platform

```
Frontend: http://localhost:3000
Backend API: http://localhost:8000
```

**Test Login** (development mode):
- Username: `test`
- Password: `test`
- Role: Choose customer, operator, or admin

---

## 📚 Documentation

- **[SETUP.md](./SETUP.md)** - Detailed setup instructions
- **[API.md](./API.md)** - Complete API documentation
- **[database/schema.sql](./database/schema.sql)** - Database schema

---

## 🗂️ Project Structure

```
prefaero/
├── app/                          # Next.js app directory
│   ├── (public)/                 # Public pages (landing, aircraft, etc.)
│   ├── auth/                     # Authentication pages
│   │   ├── login/
│   │   └── register/
│   └── dashboard/                # Protected dashboards
│       ├── customer/
│       ├── operator/
│       └── admin/
├── api/                          # PHP backend
│   ├── auth/                     # Authentication endpoints
│   │   ├── Auth.php
│   │   ├── login.php
│   │   ├── register.php
│   │   └── logout.php
│   ├── endpoints/                # API endpoints
│   │   ├── enquiries.php
│   │   ├── quotes.php
│   │   ├── aircraft.php
│   │   └── bookings.php
│   └── config/                   # Configuration
│       ├── config.php
│       └── database.php
├── components/                   # React components
│   ├── ui/                       # shadcn/ui components
│   ├── enquiry-form.tsx
│   ├── site-header.tsx
│   └── dashboard-shell.tsx
├── contexts/                     # React contexts
│   └── AuthContext.tsx           # Authentication context
├── hooks/                        # Custom React hooks
│   └── useApi.ts                 # API request hooks
├── lib/                          # Utilities
│   └── api/                      # API client
│       ├── client.ts
│       ├── auth.ts
│       ├── enquiries.ts
│       ├── quotes.ts
│       ├── aircraft.ts
│       └── bookings.ts
├── database/                     # Database files
│   ├── schema.sql                # Database schema
│   └── test-data.sql             # Sample data
├── public/                       # Static assets
└── styles/                       # Global styles
```

---

## 🎯 Core Workflows

### Customer Journey

1. **Register/Login** → Customer account created
2. **Create Enquiry** → Submit flight requirements
3. **Receive Quotes** → Operators submit competitive quotes
4. **Compare & Select** → Review quotes and select best option
5. **Booking Created** → Confirmed flight booking
6. **Flight Completion** → Rate experience (future feature)

### Operator Journey

1. **Register/Login** → Operator account (pending approval)
2. **Add Aircraft** → Build fleet inventory
3. **Browse Enquiries** → View open charter requests
4. **Submit Quote** → Provide pricing and details
5. **Quote Accepted** → Booking confirmed
6. **Commission Payment** → Platform commission handled

### Admin Journey

1. **Login** → Admin dashboard access
2. **Approve Operators** → Review and approve new operators
3. **Monitor Platform** → View analytics and metrics
4. **Manage Users** → Customer and operator management
5. **Track Commissions** → Financial oversight

---

## 📊 Database Schema

### Core Tables

- **users** - All platform users (customers, operators, admins)
- **enquiries** - Customer flight requests
- **enquiry_legs** - Individual flight segments
- **aircraft** - Operator fleet inventory
- **quotes** - Operator quotes on enquiries
- **bookings** - Confirmed bookings
- **commission_payments** - Financial tracking
- **user_settings** - User preferences
- **platform_settings** - Global configuration

### Key Relationships

```
users (1) → (many) enquiries
enquiries (1) → (many) enquiry_legs
enquiries (1) → (many) quotes
users (1) → (many) aircraft
aircraft (1) → (many) quotes
quotes (1) → (1) bookings
```

---

## 🔐 Security Features

- ✅ Password hashing with PHP `password_hash()`
- ✅ Prepared statements (SQL injection prevention)
- ✅ Role-based access control
- ✅ Session-based authentication
- ✅ Input validation and sanitization
- ✅ CORS configuration
- ✅ Secure foreign key constraints

---

## 🚦 API Endpoints

### Authentication
- `POST /api/auth/login.php` - User login
- `POST /api/auth/register.php` - User registration
- `POST /api/auth/logout.php` - User logout
- `GET /api/auth/me.php` - Get current user

### Enquiries
- `GET /api/endpoints/enquiries.php` - List enquiries
- `POST /api/endpoints/enquiries.php` - Create enquiry
- `PUT /api/endpoints/enquiries.php?id=X` - Update enquiry
- `DELETE /api/endpoints/enquiries.php?id=X` - Delete enquiry

### Quotes
- `GET /api/endpoints/quotes.php` - List quotes
- `POST /api/endpoints/quotes.php` - Create quote
- `PUT /api/endpoints/quotes.php?id=X` - Update quote (accept/decline)

### Aircraft
- `GET /api/endpoints/aircraft.php` - List aircraft
- `POST /api/endpoints/aircraft.php` - Add aircraft
- `PUT /api/endpoints/aircraft.php?id=X` - Update aircraft
- `DELETE /api/endpoints/aircraft.php?id=X` - Delete aircraft

### Bookings
- `GET /api/endpoints/bookings.php` - List bookings
- `PUT /api/endpoints/bookings.php?id=X` - Update booking

See **[API.md](./API.md)** for complete documentation.

---

## 🧪 Testing

### Test Accounts

All test users have password: `test`

**Customers:**
- test@customer.com
- john.smith@example.com
- emma.wilson@example.com

**Operators:**
- test@operator.com (Test Aviation Ltd)
- contact@skyexec.com (SkyExec Aviation)
- bookings@elitejets.com (Elite Jets Limited)

**Admin:**
- harpdigital@outlook.com

**Development Mode:**
- Username: `test`, Password: `test`, Role: any

---

## 🔧 Configuration

### Development vs Production

**Development** (`api/config/config.php`):
```php
define('ENVIRONMENT', 'development');
define('DEV_MODE', true);  // Allows test/test login
```

**Production**:
```php
define('ENVIRONMENT', 'production');
define('DEV_MODE', false);  // Disable dev login
// Update secrets, enable HTTPS, restrict CORS
```

---

## 📈 Future Enhancements

- [ ] Real-time notifications (WebSocket/Pusher)
- [ ] In-app messaging between customers and operators
- [ ] Review and rating system
- [ ] Payment processing integration (Stripe)
- [ ] Advanced search and filtering
- [ ] Mobile app (React Native)
- [ ] Email notifications
- [ ] Flight tracking integration
- [ ] Multi-currency support
- [ ] Admin analytics dashboard

---

## 🤝 Contributing

This is a private project. For questions or support, contact the development team.

---

## 📄 License

Proprietary - All rights reserved by PrefAero Limited.

---

## 🆘 Support

### Common Issues

**Database connection fails:**
- Check MySQL is running
- Verify credentials in `api/config/config.php`
- Ensure database exists

**CORS errors:**
- Update `ALLOWED_ORIGINS` in config
- Check PHP CORS headers are set

**Login not working:**
- Verify PHP session is enabled
- Check `credentials: 'include'` in API client
- Ensure cookies are enabled

See **[SETUP.md](./SETUP.md)** for detailed troubleshooting.

---

## 📞 Contact

- **Website**: https://prefaero.com
- **Email**: support@prefaero.com
- **Admin**: harpdigital@outlook.com

---

## 🎉 Acknowledgments

- UI Components: [shadcn/ui](https://ui.shadcn.com/)
- Icons: [Lucide](https://lucide.dev/)
- Framework: [Next.js](https://nextjs.org/)
- Styling: [Tailwind CSS](https://tailwindcss.com/)

---

**Built with ❤️ for the private aviation industry**
