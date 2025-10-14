# Quick Start Guide - Fix Firebase Error

## 🚨 **CURRENT ISSUE: Firebase Configuration Error**

The backend server is failing because of invalid Firebase credentials. Here's how to fix it:

## 🔧 **IMMEDIATE FIX (2 minutes)**

### **Option 1: Disable Firebase (Recommended for Testing)**

Edit your `backend/.env` file and change these lines:

```env
# Change this line:
FIREBASE_PRIVATE_KEY=your_private_key_here

# To this:
FIREBASE_PRIVATE_KEY=test_key_for_development
```

### **Option 2: Use Minimal Configuration**

Replace your entire `.env` file content with:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=postgres
DB_PASSWORD=password

# JWT Configuration
JWT_SECRET=my_super_secret_jwt_key_for_development_only
JWT_EXPIRES_IN=90d

# Firebase Configuration (DISABLED)
FIREBASE_PROJECT_ID=test-project
FIREBASE_PRIVATE_KEY_ID=test
FIREBASE_PRIVATE_KEY=test_key_for_development
FIREBASE_CLIENT_EMAIL=test@test.com
FIREBASE_CLIENT_ID=test
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token

# Cloudinary Configuration (DISABLED)
CLOUDINARY_CLOUD_NAME=test
CLOUDINARY_API_KEY=test
CLOUDINARY_API_SECRET=test

# Server Configuration
PORT=5000
NODE_ENV=development
```

## 🚀 **TEST THE FIX**

1. **Save the .env file** with the new configuration
2. **Restart the backend server**:
   ```bash
   cd backend
   npm run dev
   ```
3. **Check for success messages**:
   - ✅ "Firebase credentials not configured. Firebase features will be disabled."
   - ✅ "Server running on port 5000"

## 📋 **WHAT THIS FIXES**

- ✅ **Backend server will start** without Firebase errors
- ✅ **Database operations will work** (user registration, login)
- ✅ **JWT authentication will work** for API calls
- ⚠️ **Firebase features disabled** (email verification, SMS OTP)
- ⚠️ **Cloudinary features disabled** (image uploads)

## 🎯 **NEXT STEPS**

1. **Test the backend** - Visit http://localhost:5000/api/health
2. **Test the frontend** - Visit http://localhost:5173
3. **Configure real services** later when needed

## 🔧 **FOR PRODUCTION**

When you're ready to use real services:

1. **Firebase Setup**:
   - Create a Firebase project
   - Download service account key
   - Update .env with real credentials

2. **Cloudinary Setup**:
   - Create a Cloudinary account
   - Get API credentials
   - Update .env with real credentials

3. **Database Setup**:
   - Set up PostgreSQL
   - Import the company_db file
   - Update .env with real database credentials

## ✅ **EXPECTED RESULT**

After applying this fix, you should see:

```
✅ Firebase credentials not configured. Firebase features will be disabled.
✅ Server running on port 5000
✅ Health check: http://localhost:5000/api/health
```

**The server will start successfully and you can begin development!** 🚀



