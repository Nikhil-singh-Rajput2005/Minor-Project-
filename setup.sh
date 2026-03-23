#!/bin/bash

# College Connect - Setup Script
# This script automates the initial setup for development

echo "🚀 College Connect - Setup Script"
echo "=================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 14+ from nodejs.org"
    exit 1
fi
echo "✅ Node.js found: $(node --version)"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install npm"
    exit 1
fi
echo "✅ npm found: $(npm --version)"

# Backend Setup
echo ""
echo "📦 Setting up Backend..."
cd backend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
else
    echo "Dependencies already installed"
fi

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cat > .env << EOF
MONGO_URI=mongodb://localhost:27017/college-connect
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
EOF
    echo "✅ .env file created. Please update with your values"
else
    echo "✅ .env file already exists"
fi

# Frontend Setup
echo ""
echo "📦 Setting up Frontend..."
cd ../frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
else
    echo "Dependencies already installed"
fi

# Create .env.local if it doesn't exist
if [ ! -f ".env.local" ]; then
    echo "Creating .env.local file..."
    cat > .env.local << EOF
VITE_API_URL=http://localhost:5000/api
EOF
    echo "✅ .env.local file created"
else
    echo "✅ .env.local file already exists"
fi

# Final instructions
echo ""
echo "=================================="
echo "✅ Setup Complete!"
echo "=================================="
echo ""
echo "📋 Next Steps:"
echo ""
echo "1. Ensure MongoDB is running:"
echo "   - Local: mongod"
echo "   - Or use MongoDB Atlas and update MONGO_URI in backend/.env"
echo ""
echo "2. Start Backend (from backend folder):"
echo "   npm run dev"
echo ""
echo "3. Start Frontend (from frontend folder - new terminal):"
echo "   npm run dev"
echo ""
echo "4. Open browser:"
echo "   http://localhost:5173"
echo ""
echo "📚 Documentation:"
echo "   - Main: README.md"
echo "   - Environment Setup: ENV_SETUP.md"
echo "   - Deployment: DEPLOYMENT.md"
echo ""
echo "Happy coding! 🎉"
