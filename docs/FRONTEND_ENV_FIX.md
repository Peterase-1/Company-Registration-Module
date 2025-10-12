# 🌐 Frontend Environment Fix

## 🚨 **CRITICAL: Create Frontend .env File**

You need to create a `.env` file in the `frontend/` directory to fix the API connection.

### **📁 Create `frontend/.env` file:**

1. **Navigate to the frontend directory:**
   ```bash
   cd company-registration-module/frontend
   ```

2. **Create a new file named `.env`** (if it doesn't exist)

3. **Add this content to the file:**
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

### **🔧 Alternative: Use PowerShell to create the file:**

```powershell
cd company-registration-module/frontend
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

### **✅ Expected Result:**

After creating the `.env` file:
- ✅ Frontend will connect to backend API
- ✅ Registration form will work properly
- ✅ No more 400 Bad Request errors

### **🚀 Test the Application:**

1. **Backend**: http://localhost:5000 (should be running)
2. **Frontend**: http://localhost:3002 (should be running)
3. **Test registration** with valid data

**This will fix the API connection issues!** 🔗✨

