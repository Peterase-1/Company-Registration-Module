# 🔗 Comprehensive API Documentation

## Company Registration & Verification Module API

### Base URL
```
http://localhost:5000/api
```

### Authentication
All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

## 📋 **API Endpoints Overview**

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | User registration | ❌ |
| POST | `/auth/login` | User login | ❌ |
| GET | `/auth/profile` | Get user profile | ✅ |
| POST | `/auth/verify-email` | Email verification | ✅ |
| POST | `/auth/verify-mobile` | Mobile verification | ✅ |
| POST | `/company/register` | Company registration | ✅ |
| GET | `/company/profile` | Get company profile | ✅ |
| PUT | `/company/profile` | Update company profile | ✅ |
| POST | `/company/upload-image` | Upload company images | ✅ |

---

## 🔐 **Authentication Endpoints**

### 1. Register User
```http
POST /auth/register
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "full_name": "John Doe",
  "gender": "M",
  "mobile_no": "+1234567890"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "full_name": "John Doe",
      "gender": "M",
      "mobile_no": "+1234567890",
      "is_mail_verified": false,
      "is_mo_verified": false,
      "created_at": "2024-01-15T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
```json
// 400 Bad Request - Validation Error
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}

// 409 Conflict - User Already Exists
{
  "success": false,
  "message": "User with this email already exists"
}
```

### 2. Login User
```http
POST /auth/login
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "full_name": "John Doe",
      "is_mail_verified": true,
      "is_mo_verified": false
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
```json
// 401 Unauthorized - Invalid Credentials
{
  "success": false,
  "message": "Invalid email or password"
}

// 400 Bad Request - Missing Fields
{
  "success": false,
  "message": "Email and password are required"
}
```

### 3. Get User Profile
```http
GET /auth/profile
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User profile retrieved successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "full_name": "John Doe",
      "gender": "M",
      "mobile_no": "+1234567890",
      "is_mail_verified": true,
      "is_mo_verified": false,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  }
}
```

**Error Responses:**
```json
// 401 Unauthorized - Invalid Token
{
  "success": false,
  "message": "Invalid or expired token"
}

// 404 Not Found - User Not Found
{
  "success": false,
  "message": "User not found"
}
```

### 4. Verify Email
```http
POST /auth/verify-email
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "idToken": "firebase-id-token-from-client"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Email verified successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "is_mail_verified": true
    }
  }
}
```

**Error Responses:**
```json
// 400 Bad Request - Invalid Token
{
  "success": false,
  "message": "Invalid Firebase token"
}

// 401 Unauthorized - Token Required
{
  "success": false,
  "message": "Firebase token is required"
}
```

### 5. Verify Mobile
```http
POST /auth/verify-mobile
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "idToken": "firebase-id-token-from-client"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Mobile number verified successfully",
  "data": {
    "user": {
      "id": 1,
      "mobile_no": "+1234567890",
      "is_mo_verified": true
    }
  }
}
```

---

## 🏢 **Company Endpoints**

### 6. Register Company
```http
POST /company/register
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "company_name": "Acme Corporation",
  "address": "123 Business Street",
  "city": "Business City",
  "state": "Business State",
  "country": "Business Country",
  "postal_code": "12345",
  "industry": "Technology",
  "organization_type": "Corporation",
  "team_size": "50-100",
  "founded_date": "2020-01-01",
  "website": "https://acme.com",
  "description": "A leading technology company",
  "company_vision": "To revolutionize the tech industry",
  "social_links": {
    "linkedin": "https://linkedin.com/company/acme",
    "twitter": "https://twitter.com/acme",
    "facebook": "https://facebook.com/acme"
  },
  "map_location": "123.456, 78.901",
  "phone_country_code": "+1",
  "phone_number": "1234567890",
  "email": "contact@acme.com"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Company registered successfully",
  "data": {
    "company": {
      "id": 1,
      "company_name": "Acme Corporation",
      "industry": "Technology",
      "website": "https://acme.com",
      "founded_date": "2020-01-01",
      "description": "A leading technology company",
      "address": "123 Business Street",
      "city": "Business City",
      "state": "Business State",
      "country": "Business Country",
      "postal_code": "12345",
      "social_links": {
        "linkedin": "https://linkedin.com/company/acme",
        "twitter": "https://twitter.com/acme",
        "facebook": "https://facebook.com/acme"
      },
      "created_at": "2024-01-15T10:30:00Z"
    }
  }
}
```

**Error Responses:**
```json
// 400 Bad Request - Validation Error
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "company_name",
      "message": "Company name is required"
    }
  ]
}

// 409 Conflict - Company Already Exists
{
  "success": false,
  "message": "Company already registered for this user"
}
```

### 7. Get Company Profile
```http
GET /company/profile
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Company profile retrieved successfully",
  "data": {
    "company": {
      "id": 1,
      "company_name": "Acme Corporation",
      "industry": "Technology",
      "organization_type": "Corporation",
      "team_size": "50-100",
      "founded_date": "2020-01-01",
      "website": "https://acme.com",
      "description": "A leading technology company",
      "company_vision": "To revolutionize the tech industry",
      "address": "123 Business Street",
      "city": "Business City",
      "state": "Business State",
      "country": "Business Country",
      "postal_code": "12345",
      "social_links": {
        "linkedin": "https://linkedin.com/company/acme",
        "twitter": "https://twitter.com/acme",
        "facebook": "https://facebook.com/acme"
      },
      "map_location": "123.456, 78.901",
      "phone_country_code": "+1",
      "phone_number": "1234567890",
      "email": "contact@acme.com",
      "logo_url": "https://cloudinary.com/logo.jpg",
      "banner_url": "https://cloudinary.com/banner.jpg",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  }
}
```

**Error Responses:**
```json
// 404 Not Found - No Company Profile
{
  "success": false,
  "message": "No company profile found for this user"
}
```

### 8. Update Company Profile
```http
PUT /company/profile
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "company_name": "Updated Acme Corporation",
  "industry": "Technology",
  "website": "https://updated-acme.com",
  "description": "An updated technology company",
  "address": "456 Updated Street",
  "social_links": {
    "linkedin": "https://linkedin.com/company/updated-acme"
  }
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Company profile updated successfully",
  "data": {
    "company": {
      "id": 1,
      "company_name": "Updated Acme Corporation",
      "industry": "Technology",
      "website": "https://updated-acme.com",
      "description": "An updated technology company",
      "address": "456 Updated Street",
      "updated_at": "2024-01-15T11:30:00Z"
    }
  }
}
```

### 9. Upload Company Image
```http
POST /company/upload-image
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**
- `image`: File (logo or banner image)
- `type`: String ("logo" or "banner")

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Image uploaded successfully",
  "data": {
    "url": "https://cloudinary.com/uploaded-image.jpg",
    "type": "logo",
    "logo_url": "https://cloudinary.com/uploaded-image.jpg"
  }
}
```

**Error Responses:**
```json
// 400 Bad Request - Invalid File
{
  "success": false,
  "message": "Invalid file type. Only images are allowed"
}

// 400 Bad Request - Missing Fields
{
  "success": false,
  "message": "Image file and type are required"
}
```

---

## 📊 **Response Format Standards**

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "field_name",
      "message": "Field-specific error message"
    }
  ]
}
```

---

## 🔢 **HTTP Status Codes**

| Code | Description | Usage |
|------|-------------|-------|
| 200 | OK | Successful GET, PUT requests |
| 201 | Created | Successful POST requests |
| 400 | Bad Request | Validation errors, invalid data |
| 401 | Unauthorized | Missing or invalid authentication |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Duplicate resource |
| 500 | Internal Server Error | Server-side errors |

---

## 🛡️ **Security Features**

### Authentication
- JWT tokens with 24-hour expiration
- Password hashing with bcrypt
- Firebase integration for email/mobile verification

### Validation
- Input sanitization and validation
- SQL injection prevention
- XSS protection

### CORS
- Configured for frontend domain
- Secure headers with Helmet

---

## 🧪 **Testing Examples**

### cURL Examples

**Register User:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","full_name":"Test User","gender":"M","mobile_no":"+1234567890"}'
```

**Login User:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Get Company Profile:**
```bash
curl -X GET http://localhost:5000/api/company/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### JavaScript Examples

**Register User:**
```javascript
const response = await fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'test@example.com',
    password: 'password123',
    full_name: 'Test User',
    gender: 'M',
    mobile_no: '+1234567890'
  })
});

const data = await response.json();
console.log(data);
```

**Upload Image:**
```javascript
const formData = new FormData();
formData.append('image', fileInput.files[0]);
formData.append('type', 'logo');

const response = await fetch('http://localhost:5000/api/company/upload-image', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  body: formData
});

const data = await response.json();
console.log(data);
```

---

## 📈 **Rate Limiting**

| Endpoint Type | Limit | Window |
|---------------|-------|--------|
| Authentication | 5 requests | 1 minute |
| Company Operations | 10 requests | 1 minute |
| Image Upload | 3 requests | 1 minute |

---

## 🔧 **Development Notes**

### Environment Variables
```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=your_username
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret
FIREBASE_PROJECT_ID=your_project_id
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Database Schema
- Users table with verification status
- Company profiles with social links
- Image URLs for logos and banners
- Audit trails with timestamps

---

**📚 This documentation covers all 9 API endpoints with comprehensive examples and error handling.**




