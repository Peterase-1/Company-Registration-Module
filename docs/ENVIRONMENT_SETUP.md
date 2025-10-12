# Environment Setup Guide

## 🔧 **CONFIGURE YOUR .env FILE**

You need to update the `.env` file in the `backend` folder with your actual credentials:

### **1. Database Configuration (PostgreSQL)**
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=postgres
DB_PASSWORD=your_actual_password
```

### **2. JWT Configuration**
```env
JWT_SECRET=your_very_secure_jwt_secret_key_here
JWT_EXPIRES_IN=90d
```

### **3. Firebase Configuration**
Get these from Firebase Console → Project Settings → Service Accounts:

```env
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY_ID=your_private_key_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nyour_actual_private_key\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=your_client_id
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
```

### **4. Cloudinary Configuration**
Get these from Cloudinary Dashboard:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### **5. Server Configuration**
```env
PORT=5000
NODE_ENV=development
```

## 🚀 **QUICK START (For Testing)**

If you want to test the application quickly without external services, you can use these minimal settings:

```env
# Database (use any PostgreSQL database)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=test_db
DB_USER=postgres
DB_PASSWORD=password

# JWT (any random string)
JWT_SECRET=my_super_secret_jwt_key_for_development
JWT_EXPIRES_IN=90d

# Firebase (can be dummy for now)
FIREBASE_PROJECT_ID=test-project
FIREBASE_PRIVATE_KEY_ID=test
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\ntest\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=test@test.com
FIREBASE_CLIENT_ID=test
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token

# Cloudinary (can be dummy for now)
CLOUDINARY_CLOUD_NAME=test
CLOUDINARY_API_KEY=test
CLOUDINARY_API_SECRET=test

# Server
PORT=5000
NODE_ENV=development
```

## 📋 **NEXT STEPS**

1. **Edit the .env file** with your actual credentials
2. **Set up PostgreSQL** database
3. **Import the company_db** file
4. **Start the development servers**

## ⚠️ **IMPORTANT NOTES**

- **Never commit .env file** to version control
- **Use strong passwords** for production
- **Keep credentials secure** and don't share them
- **Test with dummy data** first before using real services


