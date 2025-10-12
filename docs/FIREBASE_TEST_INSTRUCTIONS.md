# 🧪 Firebase Authentication Test Instructions

## 🎯 **TEST YOUR FIREBASE AUTH WITH YOUR CREDENTIALS**

### **📧 Your Test Credentials:**
- **Email**: pasegid@gmail.com
- **Mobile**: +251945801419
- **Password**: (you'll need to set this)

---

## 🚀 **STEP 1: Start Your Servers**

### **Backend Server (Already Running)**
```bash
# Backend is running on http://localhost:5000
# ✅ Status: Server is running
```

### **Frontend Server**
```bash
# Open new terminal and run:
cd frontend
npm run dev
# Should start on http://localhost:3002
```

---

## 🔥 **STEP 2: Test Firebase Authentication**

### **2.1 Test Registration (New User)**

1. **Open Browser**: http://localhost:3002
2. **Go to Registration Page**
3. **Fill Form with Your Credentials**:
   ```
   Full Name: Your Name
   Mobile Number: +251945801419
   Organization Email: pasegid@gmail.com
   Gender: Male
   Password: password123
   Confirm Password: password123
   ✅ I agree to the privacy policy
   ```
4. **Click "Register"**
5. **Check Browser Console** for logs:
   - `📤 Sending registration data:`
   - `✅ Firebase user created:`
   - `✅ Email verification sent`

### **2.2 Check Firebase Console**

1. **Go to**: https://console.firebase.google.com
2. **Select Project**: `company-registration-mod-e9820`
3. **Authentication** → **Users**
4. **Verify**: User `pasegid@gmail.com` appears
5. **Check**: Email verification status

### **2.3 Test Email Verification**

1. **Check Your Email**: pasegid@gmail.com
2. **Look for**: Firebase verification email
3. **Click**: Verification link
4. **Return to**: Firebase Console
5. **Verify**: User shows as "Email verified"

---

## 🔐 **STEP 3: Test Login Flow**

### **3.1 Test Login**

1. **Go to**: http://localhost:3002/login
2. **Enter Credentials**:
   ```
   Email: pasegid@gmail.com
   Password: password123
   ```
3. **Click "Sign In"**
4. **Check Browser Console** for logs:
   - `📤 Attempting login:`
   - `✅ Firebase sign in successful:`

### **3.2 Test Dashboard Access**

1. **After Login**: Should redirect to dashboard
2. **Check**: Dashboard loads without errors
3. **Verify**: User data displays correctly
4. **Test**: Logout functionality

---

## 🧪 **STEP 4: Test Different Scenarios**

### **4.1 Test with Different Email**

If you want to test with a fresh email:
```
Email: test.pasegid@gmail.com
Mobile: +251945801420
```

### **4.2 Test Error Scenarios**

1. **Wrong Password**: Try login with wrong password
2. **Invalid Email**: Try with malformed email
3. **Network Issues**: Test with poor connection

---

## 🔍 **STEP 5: Debug Issues**

### **5.1 Check Backend Logs**

Look for these logs in your backend terminal:
```
✅ Firebase Admin initialized successfully
📝 Registration request body: {...}
✅ Database connection successful
```

### **5.2 Check Frontend Console**

Open browser console (F12) and look for:
```
📤 Sending registration data: {...}
✅ Firebase user created: [user-id]
✅ Email verification sent
```

### **5.3 Check Firebase Console**

1. **Authentication** → **Users**: Should see your user
2. **Authentication** → **Sign-in method**: Should be enabled
3. **Project Settings** → **General**: Check API keys

---

## ✅ **SUCCESS INDICATORS**

### **Registration Success**
- [ ] Form submits without errors
- [ ] Browser console shows Firebase logs
- [ ] Verification modal appears
- [ ] Firebase Console shows new user
- [ ] Email verification sent

### **Login Success**
- [ ] Login form works
- [ ] Redirects to dashboard
- [ ] User data displays
- [ ] No console errors

### **Firebase Console Success**
- [ ] User appears in Authentication → Users
- [ ] Email verification works
- [ ] No error messages
- [ ] Authorized domains configured

---

## 🚨 **TROUBLESHOOTING**

### **"User already exists" Error**
- **Solution**: User already registered, try login instead
- **Alternative**: Use different email for testing

### **"Invalid credentials" Error**
- **Solution**: Check password is correct
- **Alternative**: Reset password or register new user

### **"Firebase not configured" Error**
- **Solution**: Check backend `.env` file has Firebase credentials
- **Check**: Backend logs for Firebase initialization

### **No verification email**
- **Solution**: Check spam folder
- **Alternative**: Try different email provider

---

## 🎯 **QUICK TEST COMMANDS**

### **Test Backend Health**
```bash
curl http://localhost:5000/api/health
```

### **Test Registration API**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","full_name":"Test User","gender":"m","mobile_no":"+251945801419","signup_type":"e"}'
```

### **Test Login API**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"pasegid@gmail.com","password":"password123"}'
```

---

## 🎉 **EXPECTED RESULTS**

When everything works correctly:

1. **Registration**: Creates Firebase user + database record
2. **Email**: Receives verification email from Firebase
3. **Login**: Authenticates with Firebase successfully
4. **Dashboard**: Loads user data correctly
5. **Logout**: Signs out from Firebase
6. **Console**: No error messages

**Your Firebase Authentication is ready for testing!** 🔥✨

---

## 📞 **Need Help?**

If you encounter any issues:

1. **Check browser console** for errors
2. **Check backend terminal** for server errors
3. **Check Firebase Console** for authentication errors
4. **Verify environment variables** are correct
5. **Restart servers** if needed

**Test your Firebase Auth now with your credentials!** 🚀

