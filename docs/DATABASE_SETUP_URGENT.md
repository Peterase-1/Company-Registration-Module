# 🚨 URGENT: Database Setup Required

## ❌ **CURRENT ISSUE:**
The backend is running but the database `company_db` doesn't exist yet, causing the 400 Bad Request error.

## 🔧 **IMMEDIATE SOLUTION:**

### **Step 1: Create Database in pgAdmin**

1. **Open pgAdmin 4**
2. **Connect to PostgreSQL server** (localhost:5432)
3. **Create database:**
   - Right-click "Servers" → "Create" → "Database"
   - **Database name**: `company_db`
   - Click "Save"

### **Step 2: Import SQL File**

1. **Right-click on `company_db`** → "Query Tool"
2. **Click "Open File"** (📁 icon)
3. **Navigate to**: `company-registration-module/database/company_db.sql`
4. **Select the file** and click "Open"
5. **Click "Execute"** (⚡ icon) or press F5

### **Step 3: Verify Tables Created**

After import, you should see:
- ✅ Table `users` with columns: id, email, password, full_name, etc.
- ✅ Table `company_profile` with columns: id, owner_id, company_name, etc.

## 🚀 **ALTERNATIVE: Command Line Method**

```bash
# Navigate to PostgreSQL bin directory
cd "C:\Program Files\PostgreSQL\15\bin"

# Create database
createdb -U postgres company_db

# Import SQL file
psql -U postgres -d company_db -f "D:\Others 2024 _2025\Summer Practice 2025\BlueStock FinTech Internship\company-registration-module\database\company_db.sql"
```

## ✅ **EXPECTED RESULT:**

After database setup:
- ✅ Backend will connect to database successfully
- ✅ Registration will work without 400 errors
- ✅ User data will be stored in PostgreSQL

## 🔍 **VERIFY SUCCESS:**

1. **Check backend terminal** for:
   - `✅ Database connection successful`
   - `✅ Firebase Admin initialized successfully`

2. **Test registration form** - should work now!

**This will fix the 400 Bad Request error!** 🎉

