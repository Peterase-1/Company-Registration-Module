# 🛠️ Technical Setup Guide

## Company Registration & Verification Module

### 📋 **Prerequisites**
- Node.js 18+ 
- PostgreSQL 15+
- Git
- Code editor (VS Code recommended)
- Firebase account
- Cloudinary account

---

## 🚀 **Quick Start (5 minutes)**

### 1. **Clone Repository**
```bash
git clone <repository-url>
cd company-registration-module
```

### 2. **Install Dependencies**
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 3. **Environment Setup**
```bash
# Copy environment template
cp backend/env.example backend/.env

# Configure your environment variables
# See detailed configuration below
```

### 4. **Database Setup**
```bash
# Create database
createdb company_db

# Run schema
psql company_db < backend/database/company_db.sql
```

### 5. **Start Development**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

**🎉 You're ready to go! Visit `http://localhost:3000`**

---

## ⚙️ **Detailed Configuration**

### **Backend Environment Variables**

Create `backend/.env` file:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=your_username
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=24h

# Firebase Configuration
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY_ID=your_private_key_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=your_client_id
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-xxxxx%40your-project.iam.gserviceaccount.com

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# CORS Configuration
FRONTEND_URL=http://localhost:3000
```

### **Frontend Environment Variables**

Create `frontend/.env` file:

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api

# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

---

## 🗄️ **Database Setup**

### **PostgreSQL Installation**

#### **Windows**
```bash
# Download from https://www.postgresql.org/download/windows/
# Install with default settings
# Remember the password you set for 'postgres' user
```

#### **macOS**
```bash
# Using Homebrew
brew install postgresql
brew services start postgresql
```

#### **Linux (Ubuntu/Debian)**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### **Database Configuration**

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE company_db;

# Create user (optional)
CREATE USER company_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE company_db TO company_user;

# Exit psql
\q
```

### **Run Database Schema**

```bash
# Navigate to project directory
cd company-registration-module

# Run schema
psql -U postgres -d company_db -f backend/database/company_db.sql
```

---

## 🔥 **Firebase Setup**

### **1. Create Firebase Project**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `company-registration-module`
4. Enable Google Analytics (optional)
5. Click "Create project"

### **2. Enable Authentication**

1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" provider
5. Enable "Phone" provider (optional)

### **3. Generate Service Account Key**

1. Go to "Project settings" → "Service accounts"
2. Click "Generate new private key"
3. Download the JSON file
4. Copy the values to your `.env` file

### **4. Configure Firebase for Frontend**

1. Go to "Project settings" → "General"
2. Scroll down to "Your apps"
3. Click "Add app" → Web app
4. Register app with nickname
5. Copy the config values to `frontend/.env`

---

## ☁️ **Cloudinary Setup**

### **1. Create Cloudinary Account**

1. Go to [Cloudinary Console](https://console.cloudinary.com/)
2. Sign up for free account
3. Verify email address

### **2. Get API Credentials**

1. In Cloudinary Console, go to "Dashboard"
2. Copy the following values:
   - Cloud name
   - API Key
   - API Secret

### **3. Configure Environment Variables**

Add to `backend/.env`:
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## 🧪 **Testing Setup**

### **Backend Testing**

```bash
cd backend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run integration tests
npm run test:integration
```

### **Frontend Testing**

```bash
cd frontend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### **API Testing with Postman**

1. Import the Postman collection from `docs/api/Company_Registration_API.postman_collection.json`
2. Set environment variables:
   - `base_url`: `http://localhost:5000/api`
   - `jwt_token`: (will be auto-populated)
3. Run the collection to test all endpoints

---

## 🚀 **Production Deployment**

### **Environment Variables for Production**

```env
# Production Environment
NODE_ENV=production
PORT=5000

# Database (Production)
DB_HOST=your_production_db_host
DB_PORT=5432
DB_NAME=company_db_prod
DB_USER=your_production_user
DB_PASSWORD=your_production_password

# JWT (Use strong secret)
JWT_SECRET=your_very_strong_production_secret
JWT_EXPIRES_IN=24h

# Firebase (Production)
# Use production Firebase project
FIREBASE_PROJECT_ID=your_production_project_id
# ... other Firebase config

# Cloudinary (Production)
CLOUDINARY_CLOUD_NAME=your_production_cloud_name
CLOUDINARY_API_KEY=your_production_api_key
CLOUDINARY_API_SECRET=your_production_api_secret

# CORS (Production)
FRONTEND_URL=https://your-domain.com
```

### **Database Migration**

```bash
# Backup development database
pg_dump company_db > backup.sql

# Create production database
createdb company_db_prod

# Restore to production
psql company_db_prod < backup.sql
```

### **Build for Production**

```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

---

## 🔧 **Development Tools**

### **VS Code Extensions**

Install these recommended extensions:

```json
{
  "recommendations": [
    "ms-vscode.vscode-typescript-next",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-eslint",
    "ms-vscode.vscode-json",
    "ms-vscode.vscode-npm-scripts",
    "ms-vscode.vscode-postgresql"
  ]
}
```

### **Git Hooks**

```bash
# Install husky for git hooks
cd backend
npm install --save-dev husky

# Install frontend hooks
cd ../frontend
npm install --save-dev husky
```

### **Code Quality**

```bash
# Backend linting
cd backend
npm run lint
npm run lint:fix

# Frontend linting
cd frontend
npm run lint
npm run lint:fix
```

---

## 🚨 **Troubleshooting**

### **Common Issues**

#### **Database Connection Failed**
```bash
# Check PostgreSQL status
pg_ctl status

# Restart PostgreSQL
pg_ctl restart

# Check connection
psql -U postgres -d company_db
```

#### **Port Already in Use**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process
taskkill /PID <process_id> /F
```

#### **Firebase Authentication Issues**
- Verify Firebase project configuration
- Check API keys in environment variables
- Ensure Firebase project has authentication enabled
- Test with Firebase console

#### **Cloudinary Upload Issues**
- Verify API credentials
- Check image file size (max 10MB)
- Ensure proper file format (jpg, png, gif)
- Test with Cloudinary console

#### **Frontend Build Issues**
```bash
# Clear cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### **Performance Optimization**

#### **Database Optimization**
```sql
-- Add indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_company_profile_user_id ON company_profile(user_id);
CREATE INDEX idx_company_profile_company_name ON company_profile(company_name);
```

#### **Frontend Optimization**
```bash
# Analyze bundle size
cd frontend
npm run build
npx vite-bundle-analyzer dist
```

---

## 📚 **Additional Resources**

### **Documentation**
- [API Documentation](docs/api/COMPREHENSIVE_API_DOCS.md)
- [Demo Script](docs/deployment/DEMO_SCRIPT.md)
- [Development Guide](docs/development/DEVELOPMENT_GUIDE.md)

### **External Resources**
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

### **Support**
- Check the troubleshooting section above
- Review the comprehensive API documentation
- Test with the provided Postman collection
- Run the test suite to verify functionality

---

**🛠️ Your development environment is now ready for the Company Registration & Verification Module!**




