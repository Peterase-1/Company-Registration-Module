# 🔥 Firebase Setup Guide - Priority 2 Implementation

## 📋 **Overview**
This guide will help you configure Firebase authentication for the Company Registration Module, replacing the mock implementation with real Firebase services.

## 🚀 **Step 1: Create Firebase Project**

### **1.1 Access Firebase Console**
1. Go to: https://console.firebase.google.com
2. Sign in with your Google account
3. Click **"Create a project"**

### **1.2 Project Configuration**
- **Project name**: `company-registration-module`
- **Project ID**: `company-registration-module` (or auto-generated)
- **Google Analytics**: ✅ **Enable** (recommended for production)
- **Analytics account**: Choose default or create new
- **Click "Create project"**

### **1.3 Wait for Project Creation**
- Firebase will set up your project (takes 1-2 minutes)
- Click **"Continue"** when ready

---

## 🔐 **Step 2: Enable Authentication**

### **2.1 Navigate to Authentication**
1. In Firebase Console, click **"Authentication"** in left sidebar
2. Click **"Get started"**

### **2.2 Configure Sign-in Methods**
1. Go to **"Sign-in method"** tab
2. **Enable Email/Password**:
   - Click on **"Email/Password"**
   - Toggle **"Enable"** to ON
   - Click **"Save"**

3. **Enable Phone Authentication**:
   - Click on **"Phone"**
   - Toggle **"Enable"** to ON
   - Click **"Save"**

### **2.3 Configure Authorized Domains**
1. In Authentication settings, go to **"Settings"** tab
2. Scroll to **"Authorized domains"**
3. Add your domains:
   - `localhost` (for development)
   - Your production domain (when deployed)

---

## 🔑 **Step 3: Get Service Account Key**

### **3.1 Access Project Settings**
1. Click the **gear icon** (⚙️) in left sidebar
2. Select **"Project settings"**

### **3.2 Generate Service Account Key**
1. Go to **"Service accounts"** tab
2. Click **"Generate new private key"**
3. Click **"Generate key"** in the confirmation dialog
4. **Download the JSON file** (keep it secure!)

### **3.3 Extract Required Values**
From the downloaded JSON file, extract these values:
```json
{
  "type": "service_account",
  "project_id": "your-project-id",
  "private_key_id": "your-private-key-id",
  "private_key": "-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY\n-----END PRIVATE KEY-----\n",
  "client_email": "your-client-email@your-project.iam.gserviceaccount.com",
  "client_id": "your-client-id",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs/your-client-email%40your-project.iam.gserviceaccount.com"
}
```

---

## ⚙️ **Step 4: Configure Environment Variables**

### **4.1 Create .env File**
Create a `.env` file in the `backend/` directory:

```bash
# Copy from env.example
cp backend/env.example backend/.env
```

### **4.2 Update Firebase Configuration**
Edit `backend/.env` and replace the Firebase values:

```env
# Firebase Configuration
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY_ID=your-private-key-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your-client-email@your-project.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=your-client-id
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs/your-client-email%40your-project.iam.gserviceaccount.com
```

### **4.3 Update Frontend Configuration**
Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=your-web-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

**To get frontend values**:
1. In Firebase Console, go to **Project Settings**
2. Scroll down to **"Your apps"**
3. Click **"Add app"** → **Web app** (</> icon)
4. Register app name: `company-registration-frontend`
5. Copy the config values

---

## 🧪 **Step 5: Test Firebase Integration**

### **5.1 Test Backend Connection**
```bash
cd backend
npm run dev
```

Check console for:
```
✅ Firebase Admin initialized successfully
```

### **5.2 Test Authentication Endpoints**
```bash
# Test registration
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456","full_name":"Test User","gender":"m","mobile_no":"+1234567890","signup_type":"e"}'

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'
```

### **5.3 Test Frontend Connection**
```bash
cd frontend
npm run dev
```

Visit: http://localhost:5173
- Try registration with real email
- Check Firebase Console → Authentication → Users

---

## 🔧 **Step 6: Implement Real OTP Verification**

### **6.1 Update Mobile Verification**
Replace the mock OTP in `backend/src/controllers/authController.js`:

```javascript
// In verifyMobile function, replace:
if (otp === '123456') {
  // Mock verification
}

// With:
try {
  // Verify OTP with Firebase
  const verificationResult = await admin.auth().verifyIdToken(otp);
  // Update verification status
} catch (error) {
  return res.status(400).json({
    success: false,
    message: 'Invalid OTP'
  });
}
```

### **6.2 Update Email Verification**
The email verification is already implemented to work with Firebase tokens.

---

## ✅ **Step 7: Verification Checklist**

### **Backend Verification**:
- [ ] Firebase Admin SDK initialized
- [ ] Environment variables configured
- [ ] Registration creates Firebase user
- [ ] Login works with Firebase authentication
- [ ] JWT tokens generated successfully

### **Frontend Verification**:
- [ ] Firebase config loaded
- [ ] Registration form works
- [ ] Login form works
- [ ] Dashboard accessible after login
- [ ] Logout functionality works

### **Firebase Console Verification**:
- [ ] Users appear in Authentication → Users
- [ ] Email verification links work
- [ ] Phone numbers can be verified
- [ ] No authentication errors in logs

---

## 🚨 **Troubleshooting**

### **Common Issues**:

1. **"Firebase not configured" error**:
   - Check environment variables are loaded
   - Verify .env file exists in backend/
   - Restart the server

2. **"Invalid private key" error**:
   - Ensure private key includes `\n` for newlines
   - Check key is properly quoted in .env

3. **"Permission denied" error**:
   - Verify service account has proper permissions
   - Check project ID matches

4. **Frontend Firebase errors**:
   - Verify VITE_ environment variables
   - Check Firebase config in browser console

### **Debug Commands**:
```bash
# Check environment variables
cd backend && node -e "console.log(process.env.FIREBASE_PROJECT_ID)"

# Test Firebase connection
cd backend && node -e "
import admin from './src/config/firebase.js';
console.log('Firebase apps:', admin.apps.length);
"
```

---

## 🎯 **Success Criteria**

### **✅ Firebase Setup Complete When**:
1. Backend server starts without Firebase errors
2. User registration creates Firebase user
3. Login works with Firebase authentication
4. JWT tokens are generated and valid
5. Frontend can authenticate users
6. Firebase Console shows registered users

### **⏱️ Estimated Time**: 2-3 hours
### **📞 Support**: WhatsApp 9209550273 for critical issues

---

**Next Steps**: After Firebase setup, proceed to Priority 3 (Cloudinary Configuration)



