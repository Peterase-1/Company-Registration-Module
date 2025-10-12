# Database Password with # Character - Fix Guide

## 🚨 **ISSUE: Password contains # character**

If your database password contains a `#` character, it can cause issues in .env files because `#` is used for comments.

## 🔧 **SOLUTIONS:**

### **Option 1: Quote the Password (Recommended)**

In your `backend/.env` file, wrap the password in quotes:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=postgres
DB_PASSWORD="your_password_with_#_character"
```

### **Option 2: Escape the Character**

Use backslash to escape the # character:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=postgres
DB_PASSWORD=your_password_with_\#_character
```

### **Option 3: Use Single Quotes**

Single quotes preserve all characters:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=postgres
DB_PASSWORD='your_password_with_#_character'
```

## 📝 **COMPLETE .env EXAMPLE:**

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=postgres
DB_PASSWORD="your_password_with_#_character"

# JWT Configuration
JWT_SECRET=my_super_secret_jwt_key_for_development_only
JWT_EXPIRES_IN=90d

# Firebase Configuration (REAL CREDENTIALS)
FIREBASE_PROJECT_ID=company-registration-mod-e9820
FIREBASE_PRIVATE_KEY_ID=2bb5890420da0e1ec45947f5e17b34e9e186ef83
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDCu5pMDXrywSzr\n4ZgouBbQl403O3PYVmqss/mZNgX6PimcO7AJVOnM5ky09b4YcFxqiL0zup0+mCcM\nfOM9tIKrnhL+Y78DnxmY97EtjNXOX7Vo8XvbibWblYJj++NznQvhLIu3QEFahXLh\nwWFhvHdb+AT0teJfJdc4aaKVJypPyVMo8Gs/Ne+0+3hlz9iIcUVzD9jkFM37kjYY\nPTc10xOBXz5jFpqxpt+qTvGAaTLLb8kDpU9McoP9tuuqGLUZ/HzQhZxPdlUWMrYG\nhI5K4zt/mhERnf8e4VNb0usiVADF1Acox5wSJa0CNQgEVXbZmCvOxX5KefEAsDkn\njSlGdpDlAgMBAAECggEAP+WwGRF5TOuPMm1JcN8K+XIpL7zt48hjY30Aw0HDT1wT\nakT5m+5Fc2sEM4LJWBqScJCiyLUMwMvLUGEwbYBsOiT55YhUVrtfel6YQDKMu5WT\nILbQZfa3ZTB3Yxh1h2u6SK5FwCEw8KOGUUaTji752W82LRf7ii4QA15CL3/09c2u\n2UOn3KIp6enmtLi6zJlz92EfyfxD5zGIPsI6AmIUz0NV+qWzoWoCS7rJsFYFVJcK\nxbDZpn+r6kO/bLr058wTxgzlgt1k9kHCjSxh2uOW+KyuPbAkwLVGWUfJDjlpnt/Y\nHLcmojjfrjyWzmEmyWiaSOPyYUqXpyEK5bqVlHcKxwKBgQDf2IMywUt0RNcW0Mgf\n15TpjhPeg23juOYegmbCsdo7RRAIsHpctvRvFY119g8Go9JlgWqFf4xr02H5+s/V\nBy/kyXPntTLb/moQxrDK22UpISDMxfzyH+eYq5Q8/fbCQnbHwN9E+jFBcxE5eKgF\nLumjT+YNDGwCUGT/4PoraCMLLwKBgQDetIT+D6sPezcqP6bm6wLc/RuPAnseq6D/\ndRhCi43bVSV5x5b+sA3jNN7AL6lPv3I08o8UcwKZyDsgf9W1rbTeDFvSczG1J7oo\n96CV8HXadmHN1eCUas/cScgGNJKUAHT9yB3SqeRKbXoK2qcB9dSEofboqM7nnWAS\n+cjWgvtQKwKBgQCMpkORsajSjqrDmD4W2+OiePZ9GwICU1yskO02qn/gO/3eJ91K\nwl6GKfmvxAMe/fKmexHOfh1iZviqFPFf/lsWm4orbkxdtNc6YU4WuJIwrLMqV8Ee\n9fMUl8LWLBFPcGmoC8V+VuJ6KG4LOYgBcb+2MO7xBfwb3B4KNXebrJxQWwKBgQC5\nyL5pc4iwkYmjpRYG7WamFEA5PUiYfXUBpx1l5iWhI5bv0KEWNqhfMmvgx+HmtT8B\nDJhv5sH0qCUrJ3mQ5ihMVOME3TRKe6nBI1LDwqWOadONcy62oaRlkOdcxd7BuN/g\nFmFKrI/Vxx5Yj69i40E2pCbmUGzKq27KZbY1vW8JoQKBgDgBu/Zgz6esnr6PrCkb\nuzx+RwTJRAIMeYNPzppoR/1T3DxNFbiSkHC/U8CQ+PfL8AGYGZkWXNhWXwPtMxTM\nsxmr+NPxt91ueN06wqVC1n1Ebu9927K4x/CElspPCpBQ+X6XfyXaZJzoHN7hF5TO\n2xvaCPqZBFKaGQ+JbSYoMksQ\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-fbsvc@company-registration-mod-e9820.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=108092122881718459404
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token

# Cloudinary Configuration (DISABLED - using dummy values)
CLOUDINARY_CLOUD_NAME=test
CLOUDINARY_API_KEY=test
CLOUDINARY_API_SECRET=test

# Server Configuration
PORT=5000
NODE_ENV=development
```

## 🧪 **TESTING:**

After updating your .env file:

1. **Start the backend server**:
   ```bash
   cd backend
   npm run dev
   ```

2. **Check for success**:
   - ✅ "Firebase Admin initialized successfully"
   - ✅ "Server running on port 5000"
   - ✅ No database connection errors

## 🔍 **TROUBLESHOOTING:**

If you still get database connection errors:

1. **Check the password format** - Make sure it's properly quoted
2. **Verify PostgreSQL is running** - Check if PostgreSQL service is active
3. **Test connection manually** - Try connecting with psql command
4. **Check database exists** - Make sure the database `company_db` exists

## 💡 **TIPS:**

- **Always quote passwords** that contain special characters
- **Use double quotes** for most cases
- **Test the connection** after making changes
- **Keep credentials secure** - never commit .env files to version control

**Your database password with # character is now properly handled!** 🔐


