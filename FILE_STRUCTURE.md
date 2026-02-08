# PrefAero Project Structure

Complete overview of all files and their purposes.

---

## 📁 Root Directory

```
prefaero/
├── README.md                     ← Project overview and quick start
├── SETUP.md                      ← Detailed setup instructions
├── API.md                        ← Complete API documentation
├── DEPLOYMENT.md                 ← Production deployment checklist
├── IMPLEMENTATION_SUMMARY.md     ← What's been built and how to use it
├── package.json                  ← Node.js dependencies
├── tsconfig.json                 ← TypeScript configuration
├── tailwind.config.ts            ← Tailwind CSS configuration
├── next.config.mjs               ← Next.js configuration
├── .env.example                  ← Environment variables template
├── .env.local                    ← Local environment (not in git)
├── .gitignore                    ← Git ignore rules
├── setup.sh                      ← Quick setup script (Unix/Mac)
└── setup.bat                     ← Quick setup script (Windows)
```

---

## 🗄️ Database (`database/`)

```
database/
├── schema.sql                    ← Complete database schema
│                                    • 9 tables with relationships
│                                    • Foreign keys and indexes
│                                    • Default values and constraints
└── test-data.sql                 ← Sample data for development
                                     • 8 test users
                                     • 12 aircraft
                                     • 4 enquiries with quotes
                                     • 1 booking
```

**Purpose**: Database structure and test data. Import these into MySQL to create the database.

---

## 🔧 PHP Backend (`api/`)

### Configuration (`api/config/`)

```
api/config/
├── config.php                    ← Main configuration file
│                                    • Database credentials
│                                    • Environment settings
│                                    • Security secrets
│                                    • CORS configuration
├── config.example.php            ← Configuration template
│                                    • Use as reference
│                                    • Copy to config.php
└── database.php                  ← Database connection class
                                     • PDO connection
                                     • Singleton pattern
                                     • Error handling
```

**Purpose**: Backend configuration and database connection.

### Authentication (`api/auth/`)

```
api/auth/
├── Auth.php                      ← Authentication class
│                                    • Login/logout logic
│                                    • User registration
│                                    • Session management
│                                    • Role-based access
│                                    • Password hashing
│                                    • Dev mode support
├── login.php                     ← POST /api/auth/login.php
│                                    • User login endpoint
│                                    • Dev mode: test/test
├── register.php                  ← POST /api/auth/register.php
│                                    • User registration endpoint
│                                    • Customer and operator signup
├── logout.php                    ← POST /api/auth/logout.php
│                                    • User logout endpoint
└── me.php                        ← GET /api/auth/me.php
                                     • Get current user info
```

**Purpose**: User authentication and session management.

### API Endpoints (`api/endpoints/`)

```
api/endpoints/
├── enquiries.php                 ← Enquiry CRUD operations
│                                    • GET: List all enquiries
│                                    • GET?id=X: Get single enquiry
│                                    • POST: Create enquiry
│                                    • PUT?id=X: Update enquiry
│                                    • DELETE?id=X: Delete enquiry
│                                    • Role-based filtering
│                                    • Includes legs and quotes
├── quotes.php                    ← Quote operations
│                                    • GET: List quotes
│                                    • GET?id=X: Get single quote
│                                    • POST: Submit quote (operators)
│                                    • PUT?id=X: Accept/decline quote
│                                    • Auto-creates booking on accept
│                                    • Commission calculation
├── aircraft.php                  ← Aircraft fleet management
│                                    • GET: List aircraft
│                                    • GET?id=X: Get single aircraft
│                                    • POST: Add aircraft (operators)
│                                    • PUT?id=X: Update aircraft
│                                    • DELETE?id=X: Remove aircraft
│                                    • Status management
└── bookings.php                  ← Booking management
                                     • GET: List bookings
                                     • GET?id=X: Get booking details
                                     • PUT?id=X: Update booking
                                     • Includes legs and commission
```

**Purpose**: RESTful API endpoints for all platform operations.

---

## ⚛️ Frontend

### Next.js App (`app/`)

```
app/
├── layout.tsx                    ← Root layout (add AuthProvider here)
├── globals.css                   ← Global styles
├── (public)/                     ← Public pages (no auth required)
│   ├── page.tsx                  ← Landing page
│   ├── layout.tsx                ← Public layout
│   ├── aircraft/
│   │   └── page.tsx              ← Aircraft information page
│   ├── contact/
│   │   └── page.tsx              ← Contact page
│   ├── how-prefaero-works/
│   │   └── page.tsx              ← How it works page
│   ├── why-choose-prefaero/
│   │   └── page.tsx              ← Why choose page
│   ├── privacy/
│   │   └── page.tsx              ← Privacy policy
│   └── terms/
│       └── page.tsx              ← Terms of service
├── auth/                         ← Authentication pages
│   ├── login/
│   │   ├── page.tsx              ← Login page (update to use API)
│   │   └── loading.tsx           ← Loading state
│   └── register/
│       ├── page.tsx              ← Registration page (update to use API)
│       └── loading.tsx           ← Loading state
└── dashboard/                    ← Protected dashboards
    ├── customer/                 ← Customer dashboard
    │   ├── page.tsx              ← Customer home
    │   ├── layout.tsx            ← Customer layout
    │   ├── enquiries/
    │   │   ├── page.tsx          ← List enquiries
    │   │   └── [id]/
    │   │       └── page.tsx      ← Enquiry details
    │   ├── enquiry/
    │   │   └── new/
    │   │       └── page.tsx      ← Create enquiry
    │   ├── quotes/
    │   │   └── page.tsx          ← View quotes
    │   └── settings/
    │       └── page.tsx          ← Account settings
    ├── operator/                 ← Operator dashboard
    │   ├── page.tsx              ← Operator home
    │   ├── layout.tsx            ← Operator layout
    │   ├── enquiries/
    │   │   ├── page.tsx          ← Browse enquiries
    │   │   └── [id]/
    │   │       └── page.tsx      ← Enquiry details + quote form
    │   ├── quotes/
    │   │   └── page.tsx          ← My quotes
    │   ├── fleet/
    │   │   └── page.tsx          ← Manage aircraft
    │   └── settings/
    │       └── page.tsx          ← Company settings
    └── admin/                    ← Admin dashboard
        ├── page.tsx              ← Admin home
        ├── layout.tsx            ← Admin layout
        ├── enquiries/
        │   └── page.tsx          ← All enquiries
        ├── operators/
        │   └── page.tsx          ← Manage operators
        ├── customers/
        │   └── page.tsx          ← Manage customers
        ├── reports/
        │   └── page.tsx          ← Platform reports
        └── settings/
            └── page.tsx          ← Platform settings
```

**Purpose**: Next.js pages and routing. Update these to use the API.

### Components (`components/`)

```
components/
├── ui/                           ← shadcn/ui components
│   ├── button.tsx
│   ├── input.tsx
│   ├── card.tsx
│   ├── form.tsx
│   └── ... (40+ components)
├── enquiry-form.tsx              ← Flight enquiry form
├── dashboard-shell.tsx           ← Dashboard layout wrapper
├── hero-section.tsx              ← Landing page hero
├── site-header.tsx               ← Site navigation header
├── site-footer.tsx               ← Site footer
├── cta-section.tsx               ← Call-to-action section
├── how-it-works-section.tsx      ← How it works section
├── trust-section.tsx             ← Trust indicators
└── theme-provider.tsx            ← Dark mode provider
```

**Purpose**: Reusable React components. Update to use API data.

### API Integration (`lib/api/`)

```
lib/api/
├── index.ts                      ← Main export (import from here)
├── client.ts                     ← API client configuration
│                                    • Base URL configuration
│                                    • Request wrapper
│                                    • Error handling
│                                    • TypeScript types
├── auth.ts                       ← Authentication API functions
│                                    • login(credentials)
│                                    • register(data)
│                                    • logout()
│                                    • getCurrentUser()
│                                    • checkAuth()
├── enquiries.ts                  ← Enquiries API functions
│                                    • getEnquiries()
│                                    • getEnquiry(id)
│                                    • createEnquiry(data)
│                                    • updateEnquiry(id, data)
│                                    • deleteEnquiry(id)
├── quotes.ts                     ← Quotes API functions
│                                    • getQuotes(params)
│                                    • getQuote(id)
│                                    • createQuote(data)
│                                    • updateQuote(id, data)
│                                    • acceptQuote(id)
│                                    • declineQuote(id)
├── aircraft.ts                   ← Aircraft API functions
│                                    • getAircraft(params)
│                                    • getAircraftById(id)
│                                    • createAircraft(data)
│                                    • updateAircraft(id, data)
│                                    • deleteAircraft(id)
└── bookings.ts                   ← Bookings API functions
                                     • getBookings(params)
                                     • getBooking(id)
                                     • updateBooking(id, data)
                                     • cancelBooking(id)
                                     • completeBooking(id)
```

**Purpose**: TypeScript API client. Import these functions in your components.

**Usage Example**:
```typescript
import { login, getEnquiries, createQuote } from '@/lib/api';

// In component:
const handleLogin = async () => {
  const result = await login({ email, password });
  if (result.success) {
    // Redirect to dashboard
  }
};
```

### React Context (`contexts/`)

```
contexts/
└── AuthContext.tsx               ← Authentication state management
                                     • User session state
                                     • Login/logout functions
                                     • useAuth() hook
                                     • useRequireAuth() hook
                                     • Auto-redirect on auth
```

**Purpose**: Global authentication state for React.

**Usage Example**:
```typescript
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <LoginPrompt />;
  }
  
  return <div>Welcome {user.name}</div>;
}
```

### Custom Hooks (`hooks/`)

```
hooks/
├── use-toast.ts                  ← Toast notifications (shadcn)
├── use-mobile.tsx                ← Mobile detection
└── useApi.ts                     ← API request hooks
                                     • useApi(apiFunction)
                                     • useMutation(apiFunction)
                                     • Automatic loading/error states
```

**Purpose**: Reusable React hooks for common patterns.

**Usage Example**:
```typescript
import { useApi, useMutation } from '@/hooks/useApi';
import { getEnquiries, createEnquiry } from '@/lib/api';

function EnquiriesPage() {
  // Fetch data
  const { data, isLoading, error } = useApi(() => getEnquiries(), []);
  
  // Create mutation
  const { mutate: create } = useMutation(createEnquiry);
  
  const handleSubmit = async (formData) => {
    const result = await create(formData);
    if (result.success) {
      // Handle success
    }
  };
}
```

### Utilities (`lib/`)

```
lib/
├── api/                          ← API client (described above)
└── utils.ts                      ← Utility functions
                                     • cn() - className merger
                                     • Other helpers
```

---

## 🎨 Styling

```
styles/
└── globals.css                   ← Global CSS + Tailwind

tailwind.config.ts                ← Tailwind configuration
                                     • Theme colors
                                     • Custom utilities

components.json                   ← shadcn/ui config
```

---

## 📦 Static Assets

```
public/
├── images/
│   ├── aircraft/                 ← Aircraft photos
│   ├── hero-jet.jpg
│   ├── jet-interior.jpg
│   └── about-jet.jpg
├── placeholder-logo.svg
└── placeholder.svg
```

---

## 🔍 How to Use the Files

### 1. Setup (First Time)

```bash
# Run setup script
./setup.bat   # Windows
# or
./setup.sh    # Mac/Linux

# Or manually:
# 1. Import database/schema.sql
# 2. Import database/test-data.sql
# 3. Configure api/config/config.php
# 4. npm install
# 5. Create .env.local
```

### 2. Development

```bash
# Terminal 1: Start PHP backend
cd api
php -S localhost:8000

# Terminal 2: Start Next.js
npm run dev
```

### 3. Using the API in Components

```typescript
// Import API functions
import { getEnquiries, createEnquiry } from '@/lib/api';

// Use in component
const enquiries = await getEnquiries();
```

### 4. Using Authentication

```typescript
// Wrap app in AuthProvider (app/layout.tsx)
import { AuthProvider } from '@/contexts/AuthContext';

export default function RootLayout({ children }) {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );
}

// Use in components
import { useAuth } from '@/contexts/AuthContext';

function MyPage() {
  const { user, login, logout } = useAuth();
  // ...
}
```

### 5. Protected Routes

```typescript
import { useRequireAuth } from '@/contexts/AuthContext';

function CustomerDashboard() {
  const { user, isLoading } = useRequireAuth('customer');
  
  if (isLoading) return <Loading />;
  
  return <Dashboard user={user} />;
}
```

---

## 📊 File Count Summary

- **Database**: 2 files
- **PHP Backend**: 10 files
- **API Client**: 7 files
- **React Components**: 50+ files
- **Documentation**: 7 files
- **Configuration**: 6 files

**Total**: ~80+ files created/configured

---

## 🎯 Key Files for Common Tasks

### Add New Feature
1. **Database**: `database/schema.sql` - Add table
2. **Backend**: `api/endpoints/[feature].php` - Create endpoint
3. **API Client**: `lib/api/[feature].ts` - Add functions
4. **Frontend**: `app/dashboard/[role]/[feature]/page.tsx` - Add UI

### Debug Issues
1. **API Errors**: `api/endpoints/[endpoint].php` - Check logic
2. **Auth Issues**: `api/auth/Auth.php` - Check auth logic
3. **Frontend Errors**: Browser console + React DevTools
4. **Database Issues**: MySQL logs + phpMyAdmin

### Deploy to Production
1. **Checklist**: `DEPLOYMENT.md`
2. **Config**: Update `api/config/config.php`
3. **Environment**: Update `.env.production`
4. **Build**: `npm run build`

---

## 💡 Quick Reference

**Login with dev mode:**
```
Username: test
Password: test
Role: customer/operator/admin
```

**API base URL (dev):**
```
http://localhost:8000
```

**Frontend URL (dev):**
```
http://localhost:3000
```

**Test data:**
- 8 users
- 12 aircraft
- 4 enquiries
- 6 quotes
- 1 booking

---

## 📚 Documentation Files

- **README.md** - Start here
- **SETUP.md** - Detailed setup (12 sections)
- **API.md** - Complete API reference
- **DEPLOYMENT.md** - Production checklist
- **IMPLEMENTATION_SUMMARY.md** - What's built + how to use
- **FILE_STRUCTURE.md** - This file

---

**Everything you need to build and deploy PrefAero!** 🚀
