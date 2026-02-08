# 🚀 XAMPP Installation Guide for PrefAero

Complete step-by-step guide to install XAMPP and set up PrefAero.

---

## 📥 Step 1: Download XAMPP

1. **Open your browser**
2. **Go to**: https://www.apachefriends.org/download.html
3. **Download**: XAMPP for Windows (PHP 8.2 recommended)
   - File: `xampp-windows-x64-8.2.x-installer.exe`
   - Size: ~150 MB

---

## 💿 Step 2: Install XAMPP

1. **Run the installer** (right-click → Run as Administrator if needed)

2. **User Account Control warning?**
   - Click "Yes" to allow

3. **Antivirus warning?**
   - Click "Yes" or "OK" (XAMPP is safe)

4. **Select Components** screen:
   - ✅ Check: **Apache**
   - ✅ Check: **MySQL**
   - ✅ Check: **PHP**
   - ✅ Check: **phpMyAdmin**
   - ❌ Uncheck: FileZilla, Mercury, Tomcat, Perl
   - Click **Next**

5. **Installation folder**:
   - Default: `C:\xampp`
   - Click **Next**

6. **Bitnami notification**:
   - Uncheck "Learn more about Bitnami"
   - Click **Next**

7. **Ready to Install**:
   - Click **Next**

8. **Installation progress**:
   - Wait 2-3 minutes

9. **Completed**:
   - ✅ Check "Do you want to start the Control Panel now?"
   - Click **Finish**

---

## 🎛️ Step 3: Start XAMPP Services

The **XAMPP Control Panel** should open automatically.

### Start Apache

1. Find the **Apache** row
2. Click the **Start** button
3. Wait for it to turn **green** and say "Running"
4. Port should show: **80**, **443**

**Problem with Apache?**
- If it won't start, another program might be using port 80
- Click **Config** → **Apache (httpd.conf)**
- Find line `Listen 80` and change to `Listen 8080`
- Save and restart Apache
- Remember: Your URL will be `http://localhost:8080` instead

### Start MySQL

1. Find the **MySQL** row
2. Click the **Start** button
3. Wait for it to turn **green** and say "Running"
4. Port should show: **3306**

**Both should now be green and running!** ✅

---

## 🧪 Step 4: Test XAMPP

1. **Open your browser**
2. **Go to**: http://localhost/dashboard
3. **You should see**: XAMPP welcome page with orange header

**Troubleshooting:**
- If page doesn't load, check Apache is running (green)
- Try: http://localhost:8080/dashboard (if you changed the port)

---

## 🗄️ Step 5: Access phpMyAdmin

1. **In browser, go to**: http://localhost/phpmyadmin
2. **You should see**: phpMyAdmin interface (database management)
3. **Username**: root
4. **Password**: (leave blank - XAMPP has no default password)

---

## 🤖 Step 6: Run PrefAero Setup Script

Now we'll use the automated setup script:

1. **Open File Explorer**
2. **Navigate to**: `C:\Users\Andrew\Desktop\Harp\PrefAero\localweb`
3. **Find**: `setup-xampp.bat`
4. **Right-click** → **Run as Administrator**

The script will:
- ✅ Check XAMPP is installed
- ✅ Create the `prefaero` database
- ✅ Import the schema (9 tables)
- ✅ Import test data
- ✅ Set up the API in XAMPP
- ✅ Configure the frontend
- ✅ Install Node dependencies

**Wait for it to complete...**

---

## ✅ Step 7: Verify Database

1. **Go to**: http://localhost/phpmyadmin
2. **Left sidebar**: Click **prefaero**
3. **You should see 9 tables**:
   - aircraft
   - bookings
   - commission_payments
   - enquiries
   - enquiry_legs
   - platform_settings
   - quotes
   - user_settings
   - users

4. **Click on `users` table**
5. **Click "Browse"**
6. **You should see 8 test users**

**All good?** ✅ Database is ready!

---

## 🔧 Step 8: Test Backend API

1. **Open browser**
2. **Go to**: http://localhost/prefaero-api/auth/me.php

**You should see**: JSON response with an error (that's OK!)
```json
{
  "success": false,
  "message": "Not authenticated"
}
```

**This means the API is working!** ✅

---

## 🎨 Step 9: Start Next.js

The setup script should have started this automatically, but if not:

1. **Open Command Prompt**
2. **Navigate to project**:
   ```cmd
   cd C:\Users\Andrew\Desktop\Harp\PrefAero\localweb
   ```
3. **Start dev server**:
   ```cmd
   npm run dev
   ```

**You should see**:
```
- Local:        http://localhost:3000
- Ready in X ms
```

**Leave this window open** (don't close it)

---

## 🌐 Step 10: Open PrefAero! 🎉

1. **Open browser**
2. **Go to**: http://localhost:3000

**You should see**: PrefAero landing page!

---

## 🔐 Step 11: Test Login

1. **Click** "Sign In" or go to: http://localhost:3000/auth/login
2. **Enter**:
   - Username: `test`
   - Password: `test`
   - Role: Choose **Customer** (or Operator/Admin)
3. **Click** "Sign In"

**You should be redirected to the dashboard!** ✅

---

## 🎯 Quick Reference

### URLs
- **Website**: http://localhost:3000
- **Login**: http://localhost:3000/auth/login
- **Backend API**: http://localhost/prefaero-api
- **phpMyAdmin**: http://localhost/phpmyadmin
- **XAMPP Dashboard**: http://localhost/dashboard

### Login Credentials
- **Dev Mode**: test / test (any role)
- **Real Users** (all password: `test`):
  - Customer: test@customer.com
  - Operator: test@operator.com
  - Admin: harpdigital@outlook.com

### XAMPP Control Panel
- **Start Menu** → **XAMPP Control Panel**
- Always start Apache and MySQL before using PrefAero

---

## 🔄 Daily Workflow

### Starting PrefAero

1. **Open XAMPP Control Panel**
2. **Start Apache** (if not green)
3. **Start MySQL** (if not green)
4. **Open Command Prompt**:
   ```cmd
   cd C:\Users\Andrew\Desktop\Harp\PrefAero\localweb
   npm run dev
   ```
5. **Open browser**: http://localhost:3000

### Stopping PrefAero

1. **Close browser** (optional)
2. **Press Ctrl+C** in Command Prompt (stops Next.js)
3. **XAMPP Control Panel**: Stop Apache and MySQL (optional, can leave running)

---

## 🆘 Troubleshooting

### XAMPP Services Won't Start

**Apache won't start - Port 80 busy**:
```
Problem: Port 80 already in use by Skype/IIS/other program
Solution 1: Close other programs using port 80
Solution 2: Change Apache port:
  1. XAMPP Control → Config → Service and Port Settings
  2. Change Main Port from 80 to 8080
  3. Update .env.local: http://localhost:8080/prefaero-api
```

**MySQL won't start - Port 3306 busy**:
```
Problem: Another MySQL/MariaDB is already running
Solution: 
  1. Open Task Manager (Ctrl+Shift+Esc)
  2. Find and end other MySQL processes
  3. Restart XAMPP MySQL
```

### Database Issues

**Can't see prefaero database**:
```
Solution: Re-run setup-xampp.bat as Administrator
```

**Tables are empty**:
```
Solution: 
cd C:\xampp\mysql\bin
mysql -u root prefaero < "C:\Users\Andrew\Desktop\Harp\PrefAero\localweb\database\test-data.sql"
```

### Backend API Not Working

**404 errors on API calls**:
```
Check: 
1. Is C:\xampp\htdocs\prefaero-api folder present?
2. Is Apache running in XAMPP?
3. Try: http://localhost/prefaero-api/auth/login.php
```

**Database connection error**:
```
Check api\config\config.php:
- DB_HOST should be: localhost
- DB_USER should be: root
- DB_PASS should be: (empty)
```

### Frontend Issues

**npm run dev fails**:
```
Solution:
cd C:\Users\Andrew\Desktop\Harp\PrefAero\localweb
rm -rf node_modules
npm install
npm run dev
```

**Login doesn't work**:
```
1. Check .env.local has: NEXT_PUBLIC_API_URL=http://localhost/prefaero-api
2. Check backend API is accessible: http://localhost/prefaero-api/auth/me.php
3. Check browser console for errors (F12)
```

---

## 📞 Need Help?

1. Check XAMPP Control Panel - both services green?
2. Check http://localhost/phpmyadmin - can you see prefaero database?
3. Check http://localhost/prefaero-api/auth/me.php - shows JSON?
4. Check browser console (F12) for errors
5. Check XAMPP error logs: C:\xampp\apache\logs\error.log

---

## ✅ Success Checklist

Before you start developing:

- [ ] XAMPP installed at C:\xampp
- [ ] Apache running (green in XAMPP Control Panel)
- [ ] MySQL running (green in XAMPP Control Panel)
- [ ] Can access http://localhost/dashboard
- [ ] Can access http://localhost/phpmyadmin
- [ ] prefaero database exists with 9 tables
- [ ] prefaero-api folder exists in C:\xampp\htdocs
- [ ] Backend API responds: http://localhost/prefaero-api/auth/me.php
- [ ] .env.local exists with correct API URL
- [ ] npm run dev runs without errors
- [ ] Can access http://localhost:3000
- [ ] Can login with test/test

---

## 🎉 You're Ready!

Your PrefAero platform is now running locally with:
- ✅ MySQL database with test data
- ✅ PHP backend API
- ✅ Next.js frontend
- ✅ Full authentication system

**Start building!** 🚀
