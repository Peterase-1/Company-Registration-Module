# 🔥 Firebase Authentication Setup Guide

## 📋 **COMPLETE FIREBASE AUTH CONFIGURATION**

### **🎯 Overview**
This guide will help you set up Firebase Authentication for both frontend and backend, including email/password auth and SMS OTP verification.

---

## 🔧 **STEP 1: Firebase Console Configuration**

### **1.1 Enable Authentication Methods**

1. **Go to Firebase Console**: https://console.firebase.google.com
2. **Select your project**: `company-registration-mod-e9820`
3. **Navigate to Authentication**:
   - Click "Authentication" in the left sidebar
   - Click "Get started" if not already enabled

### **1.2 Configure Sign-in Methods**

1. **Go to "Sign-in method" tab**
2. **Enable Email/Password**:
   - Click "Email/Password"
   - Toggle "Enable" to ON
   - Click "Save"

3. **Enable Phone Authentication**:
   - Click "Phone"
   - Toggle "Enable" to ON
   - Click "Save"

### **1.3 Configure Authorized Domains**

1. **Go to "Settings" → "Authorized domains"**
2. **Add your domains**:
   - `localhost` (for development)
   - Your production domain (when deployed)

---

## 🖥️ **STEP 2: Frontend Firebase Configuration**

### **2.1 Install Firebase SDK (Already Done)**
```bash
# Already installed in your project
npm install firebase
```

### **2.2 Update Frontend Firebase Config**

Your `frontend/src/config/firebase.js` is already configured with:
```javascript
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC9fmw0bbm3jtF-17ZvhLE9rtvZ5G6B1IU",
  authDomain: "company-registration-mod-e9820.firebaseapp.com",
  projectId: "company-registration-mod-e9820",
  storageBucket: "company-registration-mod-e9820.firebasestorage.app",
  messagingSenderId: "326440930449",
  appId: "1:326440930449:web:706bdd37cd8c90ec610330",
  measurementId: "G-CMVNM01R4X"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
```

### **2.3 Create Firebase Auth Service**

Let me create a Firebase authentication service for the frontend:

```javascript
// frontend/src/services/firebaseAuth.js
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged
} from 'firebase/auth'
import { app } from '../config/firebase'

const auth = getAuth(app)

export const firebaseAuth = {
  // Create user with email and password
  createUser: async (email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      return userCredential.user
    } catch (error) {
      throw error
    }
  },

  // Sign in with email and password
  signIn: async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      return userCredential.user
    } catch (error) {
      throw error
    }
  },

  // Send email verification
  sendEmailVerification: async (user) => {
    try {
      await sendEmailVerification(user)
    } catch (error) {
      throw error
    }
  },

  // Send password reset email
  resetPassword: async (email) => {
    try {
      await sendPasswordResetEmail(auth, email)
    } catch (error) {
      throw error
    }
  },

  // Sign out
  signOut: async () => {
    try {
      await signOut(auth)
    } catch (error) {
      throw error
    }
  },

  // Listen to auth state changes
  onAuthStateChanged: (callback) => {
    return onAuthStateChanged(auth, callback)
  },

  // Get current user
  getCurrentUser: () => {
    return auth.currentUser
  }
}
```

---

## 🖥️ **STEP 3: Backend Firebase Configuration**

### **3.1 Backend Firebase Admin (Already Configured)**

Your backend already has Firebase Admin SDK configured in `backend/src/config/firebase.js`:

```javascript
import admin from 'firebase-admin'
import dotenv from 'dotenv'

dotenv.config()

let firebaseApp = null

// Check if Firebase credentials are properly configured
const hasValidCredentials = () => {
  return process.env.FIREBASE_PROJECT_ID &&
         process.env.FIREBASE_PRIVATE_KEY &&
         process.env.FIREBASE_CLIENT_EMAIL &&
         process.env.FIREBASE_PRIVATE_KEY !== 'your_private_key_here'
}

// Initialize Firebase only if credentials are valid
if (hasValidCredentials()) {
  try {
    const serviceAccount = {
      type: "service_account",
      project_id: process.env.FIREBASE_PROJECT_ID,
      private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
      private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      client_email: process.env.FIREBASE_CLIENT_EMAIL,
      client_id: process.env.FIREBASE_CLIENT_ID,
      auth_uri: process.env.FIREBASE_AUTH_URI,
      token_uri: process.env.FIREBASE_TOKEN_URI,
    }

    if (!admin.apps.length) {
      firebaseApp = admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      })
      console.log('✅ Firebase Admin initialized successfully')
    }
  } catch (error) {
    console.warn('⚠️  Firebase Admin initialization failed:', error.message)
  }
} else {
  console.warn('⚠️  Firebase credentials not configured. Firebase features will be disabled.')
}

export default admin
```

### **3.2 Backend Environment Variables**

Your `backend/.env` file should contain:

```env
# Firebase Configuration
FIREBASE_PROJECT_ID=company-registration-mod-e9820
FIREBASE_PRIVATE_KEY_ID=2bb5890420da0e1ec45947f5e17b34e9e186ef83
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDCu5pMDXrywSzr\n4ZgouBbQl403O3PYVmqss/mZNgX6PimcO7AJVOnM5ky09b4YcFxqiL0zup0+mCcM\nfOM9tIKrnhL+Y78DnxmY97EtjNXOX7Vo8XvbibWblYJj++NznQvhLIu3QEFahXLh\nwWFhvHdb+AT0teJfJdc4aaKVJypPyVMo8Gs/Ne+0+3hlz9iIcUVzD9jkFM37kjYY\nPTc10xOBXz5jFpqxpt+qTvGAaTLLb8kDpU9McoP9tuuqGLUZ/HzQhZxPdlUWMrYG\nhI5K4zt/mhERnf8e4VNb0usiVADF1Acox5wSJa0CNQgEVXbZmCvOxX5KefEAsDkn\njSlGdpDlAgMBAAECggEAP+WwGRF5TOuPMm1JcN8K+XIpL7zt48hjY30Aw0HDT1wT\nakT5m+5Fc2sEM4LJWBqScJCiyLUMwMvLUGEwbYBsOiT55YhUVrtfel6YQDKMu5WT\nILbQZfa3ZTB3Yxh1h2u6SK5FwCEw8KOGUUaTji752W82LRf7ii4QA15CL3/09c2u\n2UOn3KIp6enmtLi6zJlz92EfyfxD5zGIPsI6AmIUz0NV+qWzoWoCS7rJsFYFVJcK\nxbDZpn+r6kO/bLr058wTxgzlgt1k9kHCjSxh2uOW+KyuPbAkwLVGWUfJDjlpnt/Y\nHLcmojjfrjyWzmEmyWiaSOPyYUqXpyEK5bqVlHcKxwKBgQDf2IMywUt0RNcW0Mgf\n15TpjhPeg23juOYegmbCsdo7RRAIsHpctvRvFY119g8Go9JlgWqFf4xr02H5+s/V\nBy/kyXPntTLb/moQxrDK22UpISDMxfzyH+eYq5Q8/fbCQnbHwN9E+jFBcxE5eKgF\nLumjT+YNDGwCUGT/4PoraCMLLwKBgQDetIT+D6sPezcqP6bm6wLc/RuPAnseq6D/\ndRhCi43bVSV5x5b+sA3jNN7AL6lPv3I08o8UcwKZyDsgf9W1rbTeDFvSczG1J7oo\n96CV8HXadmHN1eCUas/cScgGNJKUAHT9yB3SqeRKbXoK2qcB9dSEofboqM7nnWAS\n+cjWgvtQKwKBgQCMpkORsajSjqrDmD4W2+OiePZ9GwICU1yskO02qn/gO/3eJ91K\nwl6GKfmvxAMe/fKmexHOfh1iZviqFPFf/lsWm4orbkxdtNc6YU4WuJIwrLMqV8Ee\n9fMUl8LWLBFPcGmoC8V+VuJ6KG4LOYgBcb+2MO7xBfwb3B4KNXebrJxQWwKBgQC5\nyL5pc4iwkYmjpRYG7WamFEA5PUiYfXUBpx1l5iWhI5bv0KEWNqhfMmvgx+HmtT8B\nDJhv5sH0qCUrJ3mQ5ihMVOME3TRKe6nBI1LDwqWOadONcy62oaRlkOdcxd7BuN/g\nFmFKrI/Vxx5Yj69i40E2pCbmUGzKq27KZbY1vW8JoQKBgDgBu/Zgz6esnr6PrCkb\nuzx+RwTJRAIMeYNPzppoR/1T3DxNFbiSkHC/U8CQ+PfL8AGYGZkWXNhWXwPtMxTM\nsxmr+NPxt91ueN06wqVC1n1Ebu9927K4x/CElspPCpBQ+X6XfyXaZJzoHN7hF5TO\n2xvaCPqZBFKaGQ+JbSYoMksQ\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-fbsvc@company-registration-mod-e9820.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=108092122881718459404
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
```

---

## 🔄 **STEP 4: Integration with Your App**

### **4.1 Update Frontend Auth Slice**

Let me update your auth slice to integrate with Firebase:

```javascript
// frontend/src/store/slices/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authAPI } from '../../api/auth'
import { firebaseAuth } from '../../services/firebaseAuth'

// Register user with Firebase + Backend
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (userData, { rejectWithValue }) => {
    try {
      // 1. Create Firebase user
      const firebaseUser = await firebaseAuth.createUser(userData.email, userData.password)
      
      // 2. Send email verification
      await firebaseAuth.sendEmailVerification(firebaseUser)
      
      // 3. Create user in your backend database
      const response = await authAPI.register({
        ...userData,
        firebase_uid: firebaseUser.uid
      })
      
      return {
        ...response.data,
        firebaseUser
      }
    } catch (error) {
      return rejectWithValue(error.message || 'Registration failed')
    }
  }
)

// Login user with Firebase + Backend
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      // 1. Sign in with Firebase
      const firebaseUser = await firebaseAuth.signIn(credentials.email, credentials.password)
      
      // 2. Get user data from your backend
      const response = await authAPI.login(credentials)
      
      return {
        ...response.data,
        firebaseUser
      }
    } catch (error) {
      return rejectWithValue(error.message || 'Login failed')
    }
  }
)
```

### **4.2 Update Backend Auth Controller**

Your backend auth controller already handles Firebase integration:

```javascript
// backend/src/controllers/authController.js
// The register function already:
// 1. Creates user in your database
// 2. Creates Firebase user (if Firebase is configured)
// 3. Returns success response

// The login function already:
// 1. Validates user in your database
// 2. Verifies password
// 3. Generates JWT token
```

---

## 🧪 **STEP 5: Testing Firebase Auth**

### **5.1 Test Registration Flow**

1. **Start your servers**:
   ```bash
   # Backend
   cd backend && npm run dev
   
   # Frontend  
   cd frontend && npm run dev
   ```

2. **Test registration**:
   - Go to http://localhost:3002
   - Fill out registration form
   - Submit form
   - Check Firebase Console → Authentication → Users
   - Check your database for user record

### **5.2 Test Login Flow**

1. **Test login**:
   - Go to login page
   - Enter credentials
   - Check if login works
   - Check if JWT token is generated

### **5.3 Test Email Verification**

1. **Check email**:
   - Look for verification email from Firebase
   - Click verification link
   - Check if user is verified in Firebase Console

---

## 🔧 **STEP 6: Advanced Configuration**

### **6.1 Custom Email Templates**

1. **Go to Firebase Console** → Authentication → Templates
2. **Customize email templates**:
   - Email verification template
   - Password reset template
   - Email change template

### **6.2 SMS OTP Configuration**

1. **Enable Phone Authentication** (already done)
2. **Configure SMS settings**:
   - Go to Authentication → Sign-in method → Phone
   - Set up SMS templates
   - Configure test phone numbers

### **6.3 Security Rules**

1. **Go to Firebase Console** → Authentication → Settings
2. **Configure security settings**:
   - Set password requirements
   - Configure account lockout
   - Set up reCAPTCHA

---

## ✅ **VERIFICATION CHECKLIST**

### **Frontend**
- [ ] Firebase config file exists
- [ ] Firebase Auth service created
- [ ] Auth slice updated with Firebase integration
- [ ] Registration form works with Firebase
- [ ] Login form works with Firebase
- [ ] Email verification works

### **Backend**
- [ ] Firebase Admin SDK configured
- [ ] Environment variables set
- [ ] Auth controller handles Firebase users
- [ ] JWT tokens generated correctly
- [ ] Database integration working

### **Firebase Console**
- [ ] Authentication enabled
- [ ] Email/Password sign-in enabled
- [ ] Phone sign-in enabled
- [ ] Authorized domains configured
- [ ] Service account created
- [ ] Users can be created and verified

---

## 🚨 **TROUBLESHOOTING**

### **Common Issues**

1. **"Firebase not configured" error**:
   - Check your backend `.env` file
   - Verify Firebase credentials are correct
   - Restart backend server

2. **"Invalid API key" error**:
   - Check frontend Firebase config
   - Verify API key in Firebase Console

3. **"User already exists" error**:
   - Check if user exists in Firebase Console
   - Clear browser cache and try again

4. **Email verification not working**:
   - Check spam folder
   - Verify email domain is authorized
   - Check Firebase Console → Authentication → Users

### **Debug Steps**

1. **Check browser console** for Firebase errors
2. **Check backend logs** for Firebase Admin errors
3. **Check Firebase Console** → Authentication → Users
4. **Check your database** for user records
5. **Test with different email addresses**

---

## 🎉 **SUCCESS INDICATORS**

When everything is working correctly, you should see:

- ✅ **Backend logs**: "Firebase Admin initialized successfully"
- ✅ **Frontend**: Registration creates Firebase user
- ✅ **Firebase Console**: User appears in Authentication → Users
- ✅ **Database**: User record created with Firebase UID
- ✅ **Email**: Verification email received
- ✅ **Login**: User can sign in with Firebase credentials

**Your Firebase Authentication is now fully configured and integrated!** 🔥✨

