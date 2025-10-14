# 🗄️ Database Setup - Quick Fix

## ❌ **Current Issue**: Database password authentication failed

## 🔧 **Solution Options**

### **Option 1: Set Database Password (Recommended)**

1. **Find your PostgreSQL password**:
   - Check if you set a password during PostgreSQL installation
   - Default might be: `postgres`, `admin`, `password`, or empty

2. **Create backend/.env file**:
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_registration
DB_USER=postgres
DB_PASSWORD=your_actual_password_here

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=90d

# Firebase Configuration
FIREBASE_PROJECT_ID=company-registration-mod-e9820
FIREBASE_PRIVATE_KEY_ID=05f38a2f57c754f346bb98f34d5268c0925ac3e4
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDR18ViHzSFXUkU\nVUuIMeIMaV5H7oxQ+xrFDUSEKyyIe9Rj4+vPAZkltw+TOjytKYHbkMF6hjdKgqpG\nOICNDdcyPwk7BhJzs715xdSUfvybx1rCYMvBYih5mvrbcJvUZ06LSN144C8DBguU\nb1cCWttS57qhhJsOTIKXypfE7el1v0XXDMrtNg6/8tYa/+XHAf8xkSOrQIPs1FT4\nGtZeGWFxVYznw/OTzWmumBEJu/zP7C5EVJ/e4jBNepZGUBJAjS/hst29uhHBnajh\neq1xzk7uoY+8tYyHPGiyMFAE+kwIBTHIwSGmBxt5CtriGBY904ghE41V+9FmV06c\nf/3E6pLlAgMBAAECggEAVxakvY9T3dGUZdLscQ660Qnd7h6Lr4Q3XPafq/a7Gb3C\nrN5H3Ha+V4+88A5oZjlmwng2RCJ1yf+mqVQDzgajfB/7NbrUZ55+EY7QJfz527EF\n8sv3ZD/XqnhuiioXEjT5vQa1m9f2ytt0bNs0ki6g/axcoXIGZA3O2S5khH90t7+0\nx0My7Nk8cYutr5nIbmS07llmS5mrvfAW/pd1FqRDq7BrsCE/hATvv2FcVnGO3d5+\nb4JUrao113wiX2yIOMyorlFAUXtDTciYlU5rCOAVxOg4B20x8GT+ERQqvaSzSp/4\nKODdGAOGFcs+SxnAJAhrFOsPzPecvWF0oSqmb+h6NQKBgQDuck9v3jptZlXuEQqV\nfBlbTjcc8Q8nt1jp3exAR6Pkb9pGoDyh+brjxaHnVDm0T+VSnMRKaARCXR9HelkV\nyEFK6nGIcMVrvQO11h7CGe2fVRAZq5NTzjX9gBUaTHmr5LZ7YqhpHKx8ofcM7zBR\n59qgWx7yIifnqXvUcIpAa039WwKBgQDhSmeg4IrEU9eWtzPbWHErUYRuYgU+DmLC\nX9Y1pnrQB8vUSL5MWO1IFDC8tY6U+DAUiCrNu3kLsYWKkVtBuwK4WkfZjX0xKCIN\n8fJD4VcmbYdwGl1mx7L+rs4d8CbwKoFaB6CCdxHh+6/4Kxhg0tjPGdgjJCvrRZ90\nw2hV+LlkvwKBgQCnuWqdIvFwUKKzIfOS8McZTaxAxGPHqRV28+6hzILBRdiBA2eC\n/Bn06+iVws4QQn7pnHIKcJ5GXCCLc8lEJCehXcXclo6X2U3J00Kxf/GAuSHpHKI2\nOgAKP9UYOaEAQ5IEuoIB5fSCep8/zuPrSS6ky1O6OEJflv0Oktb8tz4VrwKBgBpx\nLTCIqkDYxlj+L6vy+XVoH+8EujDKZ3UA4pdxbsCz6YyE7TDwzwjCteWwOYfqiVof\nkUaMVmy07UOSQ++3D16r2fsCzErUtwqD9zdYX243NMpHjebeUXfq9G43HZraokv6\n0S/+4a5wZ/rss/PJS4EjO2cEe9MlXM3LkZdllfzpAoGBAIZ7OmfXohHbpnWE7I1q\nUjVBwn/V0Dlnd/kqwgo04DQ7p7VvMjE581RPvqYX3h/jJ2H8XzNhnFwwBDRW+CtP\n2KuQ5n6RPvlxO2YbvFjcRN0W55hc6Y3m7W2eCWeTYfnIfV/tRClzsjrwI/JEnGOt\n0KM4WCe+XrGnDojjJrO1nVDO\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-fbsvc@company-registration-mod-e9820.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=108092122881718459404
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40company-registration-mod-e9820.iam.gserviceaccount.com

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# CORS Configuration
FRONTEND_URL=http://localhost:5173
```

### **Option 2: Reset PostgreSQL Password**

1. **Open Command Prompt as Administrator**
2. **Stop PostgreSQL service**:
   ```cmd
   net stop postgresql-x64-15
   ```

3. **Start PostgreSQL in single-user mode**:
   ```cmd
   "C:\Program Files\PostgreSQL\15\bin\postgres.exe" --single -D "C:\Program Files\PostgreSQL\15\data" postgres
   ```

4. **Reset password**:
   ```sql
   ALTER USER postgres PASSWORD 'newpassword';
   \q
   ```

5. **Start PostgreSQL service**:
   ```cmd
   net start postgresql-x64-15
   ```

### **Option 3: Use Different Database**

1. **Create new database**:
   ```sql
   CREATE DATABASE company_registration;
   CREATE USER company_user WITH PASSWORD 'company_password';
   GRANT ALL PRIVILEGES ON DATABASE company_registration TO company_user;
   ```

2. **Update .env**:
   ```env
   DB_NAME=company_registration
   DB_USER=company_user
   DB_PASSWORD=company_password
   ```

## 🧪 **Test Database Connection**

After setting up the password, test with:

```bash
cd backend
node -e "import pool from './src/config/database.js'; pool.query('SELECT NOW()').then(r => console.log('✅ DB:', r.rows[0].current_time)).catch(e => console.log('❌ DB Error:', e.message)).finally(() => pool.end())"
```

## 🎯 **Quick Test Commands**

```bash
# Test 1: Check if PostgreSQL is running
net start postgresql-x64-15

# Test 2: Connect with psql
psql -U postgres -h localhost

# Test 3: Create database
createdb company_registration

# Test 4: Test connection
psql -U postgres -d company_registration -c "SELECT NOW();"
```

## 📞 **Need Help?**

- **Common passwords**: `postgres`, `admin`, `password`, `123456`
- **Check PostgreSQL installation**: Look for password in installation notes
- **Reset password**: Use Option 2 above
- **Critical issues**: WhatsApp 9209550273

---

**Next Step**: Once database is connected, we'll test Firebase authentication endpoints! 🚀



