#!/bin/bash
# PrefAero Quick Setup Script
# Run this script to set up the development environment

echo "🚀 PrefAero Quick Setup"
echo "======================="
echo ""

# Check prerequisites
echo "📋 Checking prerequisites..."

# Check PHP
if ! command -v php &> /dev/null; then
    echo "❌ PHP is not installed. Please install PHP 7.4+ first."
    exit 1
fi
echo "✅ PHP $(php -v | head -n 1 | cut -d ' ' -f 2) found"

# Check MySQL
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed. Please install MySQL 8.x first."
    exit 1
fi
echo "✅ MySQL found"

# Check Node
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi
echo "✅ Node.js $(node -v) found"

echo ""
echo "📦 Setting up database..."
echo "Please enter your MySQL root password when prompted."
echo ""

# Create database
mysql -u root -p <<EOF
CREATE DATABASE IF NOT EXISTS prefaero CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE prefaero;
source database/schema.sql;
source database/test-data.sql;
EOF

if [ $? -eq 0 ]; then
    echo "✅ Database created and populated"
else
    echo "❌ Database setup failed. Please check your MySQL credentials."
    exit 1
fi

echo ""
echo "⚙️ Configuring backend..."

# Create config.php if it doesn't exist
if [ ! -f "api/config/config.php" ]; then
    cp api/config/config.example.php api/config/config.php
    echo "✅ Created api/config/config.php (please update database credentials)"
else
    echo "ℹ️  api/config/config.php already exists"
fi

echo ""
echo "📦 Installing frontend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed"
else
    echo "❌ npm install failed"
    exit 1
fi

echo ""
echo "📝 Creating environment file..."

# Create .env.local if it doesn't exist
if [ ! -f ".env.local" ]; then
    cat > .env.local <<EOF
NEXT_PUBLIC_API_URL=http://localhost:8000
EOF
    echo "✅ Created .env.local"
else
    echo "ℹ️  .env.local already exists"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "🎯 Next steps:"
echo "1. Update database credentials in api/config/config.php"
echo "2. Start the PHP backend: cd api && php -S localhost:8000"
echo "3. In a new terminal, start Next.js: npm run dev"
echo "4. Open http://localhost:3000/auth/login"
echo "5. Login with: test / test (choose any role)"
echo ""
echo "📚 Documentation:"
echo "- Setup guide: SETUP.md"
echo "- API docs: API.md"
echo "- Implementation summary: IMPLEMENTATION_SUMMARY.md"
echo ""
echo "Happy coding! 🚀"
