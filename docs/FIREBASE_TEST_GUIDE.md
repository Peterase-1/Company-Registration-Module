# 🧪 Firebase Authentication Test Guide

## 🎯 **TESTING YOUR FIREBASE AUTH SETUP**

### **📋 Pre-Test Checklist**

Before testing, ensure:
- [ ] Backend server is running (`npm run dev` in backend folder)
- [ ] Frontend server is running (`npm run dev` in frontend folder)
- [ ] Firebase Console is accessible
- [ ] Database is connected and working

---

## 🔥 **STEP 1: Test Firebase Console Configuration**

### **1.1 Check Authentication Settings**

1. **Go to Firebase Console**: https://console.firebase.google.com
2. **Select your project**: `company-registration-mod-e9820`
3. **Navigate to Authentication**:
   - Click "Authentication" in left sidebar
   - Click "Sign-in method" tab
   - Verify "Email/Password" is enabled
   - Verify "Phone" is enabled (optional)

### **1.2 Check Authorized Domains**

1. **Go to Authentication → Settings**
2. **Check "Authorized domains"**:
   - Should include `localhost`
   - Add your production domain when ready

---

## 🖥️ **STEP 2: Test Frontend Firebase Integration**

### **2.1 Test Registration Flow**

1. **Open browser**: http://localhost:3002
2. **Go to registration page**
3. **Fill out the form** with test data:
   ```
   Full Name: Test User
   Mobile: +1234567890
   Email: test@example.com
   Password: password123
   Gender: Male
   ```
4. **Submit the form**
5. **Check browser console** for logs:
   - `📤 Sending registration data:`
   - `✅ Firebase user created:`
   - `✅ Email verification sent`

### **2.2 Check Firebase Console**

1. **Go to Firebase Console → Authentication → Users**
2. **Verify new user appears** with email `test@example.com`
3. **Check user details**:
   - Email should be listed
   - User ID should be generated
   - Email verification status

### **2.3 Test Email Verification**

1. **Check your email** (including spam folder)
2. **Look for Firebase verification email**
3. **Click verification link**
4. **Return to Firebase Console**
5. **Verify user shows as "Email verified"**

---

## 🖥️ **STEP 3: Test Backend Firebase Integration**

### **3.1 Check Backend Logs**

1. **Open backend terminal**
2. **Look for these logs**:
   - `✅ Firebase Admin initialized successfully`
   - `📝 Registration request body:`
   - `✅ Database connection successful`

### **3.2 Test Database Integration**

1. **Check your database** for new user record
2. **Verify user has Firebase UID** (if implemented)
3. **Check all required fields** are populated

---

## 🔄 **STEP 4: Test Login Flow**

### **4.1 Test Login with Firebase**

1. **Go to login page**: http://localhost:3002/login
2. **Enter credentials**:
   ```
   Email: test@example.com
   Password: password123
   ```
3. **Submit login form**
4. **Check browser console** for logs:
   - `📤 Attempting login:`
   - `✅ Firebase sign in successful:`

### **4.2 Test Dashboard Access**

1. **After successful login**, should redirect to dashboard
2. **Check dashboard loads** without errors
3. **Verify user data** is displayed correctly

---

## 🧪 **STEP 5: Test Error Scenarios**

### **5.1 Test Invalid Credentials**

1. **Try login with wrong password**
2. **Should show error message**
3. **Check browser console** for Firebase error logs

### **5.2 Test Duplicate Registration**

1. **Try registering with same email**
2. **Should show "User already exists" error**
3. **Check Firebase Console** - should not create duplicate user

### **5.3 Test Network Issues**

1. **Disconnect internet**
2. **Try registration/login**
3. **Should show appropriate error messages**

---

## 🔍 **STEP 6: Debug Common Issues**

### **6.1 "Firebase not configured" Error**

**Symptoms**: Backend logs show "Firebase credentials not configured"

**Solution**:
1. Check `backend/.env` file has correct Firebase credentials
2. Verify private key format (with `\n` for newlines)
3. Restart backend server

### **6.2 "Invalid API key" Error**

**Symptoms**: Frontend shows Firebase API key error

**Solution**:
1. Check `frontend/src/config/firebase.js` has correct API key
2. Verify API key in Firebase Console → Project Settings
3. Clear browser cache

### **6.3 "User already exists" Error**

**Symptoms**: Registration fails with user exists error

**Solution**:
1. Check Firebase Console → Authentication → Users
2. Delete test user if needed
3. Try with different email address

### **6.4 Email Verification Not Working**

**Symptoms**: No verification email received

**Solution**:
1. Check spam folder
2. Verify email domain is authorized
3. Check Firebase Console → Authentication → Templates
4. Try with different email provider

---

## ✅ **SUCCESS INDICATORS**

### **Frontend Success**
- [ ] Registration form submits without errors
- [ ] Browser console shows Firebase success logs
- [ ] Verification modal appears after registration
- [ ] Login form works with Firebase credentials
- [ ] Dashboard loads after successful login

### **Backend Success**
- [ ] Backend logs show "Firebase Admin initialized successfully"
- [ ] Database connection successful
- [ ] User records created in database
- [ ] JWT tokens generated correctly

### **Firebase Console Success**
- [ ] Users appear in Authentication → Users
- [ ] Email verification works
- [ ] No error messages in Firebase Console
- [ ] Authorized domains configured correctly

### **Database Success**
- [ ] User records created with all required fields
- [ ] Firebase UID stored (if implemented)
- [ ] No duplicate records
- [ ] All constraints satisfied

---

## 🚨 **TROUBLESHOOTING COMMANDS**

### **Check Backend Status**
```bash
cd backend
npm run dev
# Look for: "Firebase Admin initialized successfully"
```

### **Check Frontend Status**
```bash
cd frontend
npm run dev
# Open browser console and check for Firebase errors
```

### **Test API Endpoints**
```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Test registration endpoint
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","full_name":"Test User","gender":"m","mobile_no":"1234567890","signup_type":"e"}'
```

### **Check Database Connection**
```bash
# Connect to your database and check users table
psql -U postgres -d company_db -c "SELECT * FROM users;"
```

---

## 🎉 **COMPLETION CHECKLIST**

When everything is working correctly:

- [ ] **Registration**: Creates Firebase user + database record
- [ ] **Email Verification**: Firebase sends verification email
- [ ] **Login**: Firebase authentication works
- [ ] **Dashboard**: User can access after login
- [ ] **Logout**: Firebase sign out works
- [ ] **Error Handling**: Proper error messages shown
- [ ] **Database**: All records created correctly
- [ ] **Console**: No error messages in browser/backend

**Your Firebase Authentication is fully configured and working!** 🔥✨

---

## 📞 **Need Help?**

If you encounter issues:

1. **Check browser console** for frontend errors
2. **Check backend terminal** for server errors
3. **Check Firebase Console** for authentication errors
4. **Verify environment variables** are correct
5. **Restart both servers** if needed

**Your Firebase Auth setup is complete and ready for production!** 🚀

