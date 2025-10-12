# 🗄️ Database Clear Guide

## 🎯 **OBJECTIVE:**
Clear all users from the database so you can register a new user.

## 🔧 **METHOD 1: Using pgAdmin (Recommended)**

### **Step 1: Open pgAdmin**
1. **Open pgAdmin 4** on your computer
2. **Connect to your PostgreSQL server** (localhost:5432)
3. **Navigate to**: `company_db` database

### **Step 2: Clear Users Table**
1. **Right-click** on `company_db` → **Query Tool**
2. **Copy and paste** this SQL:
```sql
-- Clear all users from the database
DELETE FROM users;

-- Reset the sequence to start from 1
ALTER SEQUENCE users_id_seq RESTART WITH 1;

-- Show the result
SELECT 'Database cleared successfully' as message;
```
3. **Click Execute** (⚡ icon) or press **F5**
4. **Verify**: Should show "Database cleared successfully"

## 🔧 **METHOD 2: Using Command Line**

### **Step 1: Open Command Prompt**
1. **Press**: `Win + R`
2. **Type**: `cmd`
3. **Press**: Enter

### **Step 2: Navigate to PostgreSQL**
```bash
cd "C:\Program Files\PostgreSQL\15\bin"
```

### **Step 3: Clear Database**
```bash
psql -U postgres -d company_db -c "DELETE FROM users;"
psql -U postgres -d company_db -c "ALTER SEQUENCE users_id_seq RESTART WITH 1;"
```

## 🔧 **METHOD 3: Using PowerShell**

### **Step 1: Open PowerShell**
1. **Press**: `Win + X`
2. **Select**: "Windows PowerShell"

### **Step 2: Execute Commands**
```powershell
# Navigate to PostgreSQL bin directory
cd "C:\Program Files\PostgreSQL\15\bin"

# Clear users table
.\psql.exe -U postgres -d company_db -c "DELETE FROM users;"

# Reset sequence
.\psql.exe -U postgres -d company_db -c "ALTER SEQUENCE users_id_seq RESTART WITH 1;"
```

## 🔧 **METHOD 4: Using SQL File**

### **Step 1: Use the SQL File**
I've created a `clear_database.sql` file in your project root.

### **Step 2: Execute the File**
```bash
# Using command line
psql -U postgres -d company_db -f "clear_database.sql"

# Or using pgAdmin
# Right-click company_db → Query Tool → Open File → Select clear_database.sql → Execute
```

## ✅ **VERIFICATION STEPS:**

### **Check Database is Clear**
1. **Open pgAdmin**
2. **Navigate to**: `company_db` → `Tables` → `users`
3. **Right-click** → **View/Edit Data** → **All Rows**
4. **Verify**: Table should be empty

### **Check Sequence is Reset**
1. **Query Tool** in pgAdmin
2. **Run**: `SELECT nextval('users_id_seq');`
3. **Should return**: 1 (or next available ID)

## 🧪 **TEST NEW REGISTRATION:**

### **Step 1: Start Your Servers**
```bash
# Backend (if not running)
cd backend
npm run dev

# Frontend (if not running)
cd frontend
npm run dev
```

### **Step 2: Test Registration**
1. **Open**: http://localhost:3000
2. **Go to**: Registration page
3. **Fill form** with your credentials
4. **Submit**: Should work without "user already exists" error

### **Step 3: Verify Success**
1. **Check**: Registration should succeed
2. **Check**: Firebase user created
3. **Check**: Database user created
4. **Check**: Verification modal appears

## 🚨 **TROUBLESHOOTING:**

### **If pgAdmin is not installed:**
1. **Download**: https://www.pgadmin.org/download/
2. **Install**: pgAdmin 4
3. **Connect**: to your PostgreSQL server

### **If PostgreSQL path is different:**
1. **Find**: Your PostgreSQL installation
2. **Common paths**:
   - `C:\Program Files\PostgreSQL\15\bin`
   - `C:\Program Files\PostgreSQL\14\bin`
   - `C:\Program Files\PostgreSQL\13\bin`

### **If you get permission errors:**
1. **Run as Administrator**
2. **Check**: PostgreSQL service is running
3. **Verify**: Database connection

## 🎉 **SUCCESS INDICATORS:**

When database is cleared:
- ✅ **Users table**: Empty (0 rows)
- ✅ **Sequence**: Reset to 1
- ✅ **Registration**: Works without errors
- ✅ **New user**: Created successfully

## 📋 **QUICK COMMANDS:**

### **Clear Database (Copy-Paste Ready):**
```sql
DELETE FROM users;
ALTER SEQUENCE users_id_seq RESTART WITH 1;
SELECT 'Database cleared successfully' as message;
```

### **Check Database Status:**
```sql
SELECT COUNT(*) as user_count FROM users;
SELECT nextval('users_id_seq') as next_id;
```

**Your database will be cleared and ready for new user registration!** 🗄️✨

