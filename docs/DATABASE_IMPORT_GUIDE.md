# 🗄️ PostgreSQL Database Import Guide

## 📋 **STEP-BY-STEP DATABASE IMPORT**

### **Method 1: Using pgAdmin GUI (Recommended)**

1. **Open pgAdmin 4**
   - Launch pgAdmin from your desktop or start menu

2. **Connect to PostgreSQL Server**
   - Right-click on "Servers" in the left panel
   - Select "Create" → "Server..."
   - Fill in connection details:
     - **Name**: `Local PostgreSQL` (or any name you prefer)
     - **Host**: `localhost`
     - **Port**: `5432`
     - **Username**: `postgres`
     - **Password**: `your_password_with_#_character` (with quotes if needed)

3. **Create Database**
   - Right-click on your server → "Create" → "Database..."
   - **Database name**: `company_db`
   - Click "Save"

4. **Import SQL File**
   - Right-click on `company_db` → "Query Tool"
   - Click the "Open File" button (📁 icon)
   - Navigate to: `company-registration-module/database/company_db.sql`
   - Select the file and click "Open"
   - Click the "Execute" button (⚡ icon) or press F5

### **Method 2: Using Command Line (Alternative)**

1. **Open Command Prompt/PowerShell as Administrator**

2. **Navigate to PostgreSQL bin directory**:
   ```bash
   cd "C:\Program Files\PostgreSQL\15\bin"
   ```

3. **Import the database**:
   ```bash
   psql -U postgres -d company_db -f "D:\Others 2024 _2025\Summer Practice 2025\BlueStock FinTech Internship\company-registration-module\database\company_db.sql"
   ```

4. **Enter your password when prompted**

### **Method 3: Using psql Command Line**

1. **Open Command Prompt**

2. **Connect to PostgreSQL**:
   ```bash
   psql -U postgres -h localhost
   ```

3. **Create database**:
   ```sql
   CREATE DATABASE company_db;
   ```

4. **Connect to the new database**:
   ```sql
   \c company_db
   ```

5. **Import the SQL file**:
   ```sql
   \i "D:\Others 2024 _2025\Summer Practice 2025\BlueStock FinTech Internship\company-registration-module\database\company_db.sql"
   ```

## 🔍 **VERIFY DATABASE IMPORT**

After importing, verify the tables exist:

1. **In pgAdmin**:
   - Expand `company_db` → "Schemas" → "public" → "Tables"
   - You should see: `users` and `company_profile` tables

2. **Check table structure**:
   - Right-click on `users` table → "View/Edit Data" → "All Rows"
   - Right-click on `company_profile` table → "View/Edit Data" → "All Rows"

## 🚨 **TROUBLESHOOTING**

### **If you get permission errors:**
- Run pgAdmin as Administrator
- Check PostgreSQL service is running
- Verify your password is correct

### **If the SQL file path is wrong:**
- Make sure the file exists at: `company-registration-module/database/company_db.sql`
- Use the full absolute path

### **If connection fails:**
- Check PostgreSQL is running: `services.msc` → "postgresql-x64-15"
- Verify port 5432 is not blocked by firewall
- Try connecting with: `psql -U postgres -h localhost -p 5432`

## ✅ **SUCCESS INDICATORS**

After successful import, you should see:
- ✅ Database `company_db` created
- ✅ Table `users` with columns: id, email, password, full_name, etc.
- ✅ Table `company_profile` with columns: id, owner_id, company_name, etc.
- ✅ No error messages during import

## 🔗 **NEXT STEPS**

Once database is imported:
1. **Update your backend `.env` file** with correct database credentials
2. **Test backend connection** by running `npm run dev` in backend folder
3. **Verify API endpoints** work with the database

**Your database will be ready for the Company Registration Module!** 🚀

