# Frontend Environment Setup

## 🔧 **CREATE FRONTEND .env FILE**

Create a file named `.env` in the `frontend` folder with this content:

```env
VITE_API_URL=http://localhost:5000/api
```

## 📁 **FILE LOCATION:**
```
company-registration-module/
├── frontend/
│   ├── .env          ← Create this file
│   ├── src/
│   └── package.json
```

## 🚀 **STEPS:**

1. **Navigate to frontend folder**:
   ```bash
   cd frontend
   ```

2. **Create .env file**:
   ```bash
   echo VITE_API_URL=http://localhost:5000/api > .env
   ```

3. **Or create manually**:
   - Create new file named `.env`
   - Add the content: `VITE_API_URL=http://localhost:5000/api`
   - Save the file

## ✅ **WHAT THIS DOES:**

- **API Connection** - Frontend connects to backend API
- **Environment Variables** - Proper configuration for development
- **CORS Handling** - Allows frontend to call backend APIs

## 🧪 **TESTING:**

After creating the .env file:

1. **Start the frontend server**:
   ```bash
   cd frontend
   npm run dev
   ```

2. **Check the console** for any errors
3. **Visit** http://localhost:5173
4. **Test API calls** - Try registration/login

## 📋 **COMPLETE SETUP CHECKLIST:**

- ✅ Backend .env updated with Firebase credentials
- ✅ Frontend .env created with API URL
- ✅ Firebase configuration files created
- ✅ All dependencies installed
- ✅ Servers ready to start

**Your environment is now fully configured!** 🎉


