# API Documentation

## Company Registration & Verification Module API

### Base URL
```
http://localhost:5000/api
```

## 🔐 Authentication Endpoints

### Register User
```http
POST /auth/register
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

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "full_name": "John Doe"
    },
    "token": "jwt-token-here"
  }
}
```

### Login User
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "full_name": "John Doe"
    },
    "token": "jwt-token-here"
  }
}
```

### Get User Profile
```http
GET /auth/profile
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "User profile retrieved successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "full_name": "John Doe",
      "is_mail_verified": true,
      "is_mo_verified": false
    }
  }
}
```

### Verify Email
```http
POST /auth/verify-email
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "idToken": "firebase-id-token"
}
```

### Verify Mobile
```http
POST /auth/verify-mobile
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "idToken": "firebase-id-token"
}
```

## 🏢 Company Endpoints

### Register Company
```http
POST /company/register
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "company_name": "Acme Corp",
  "address": "123 Business St",
  "city": "Business City",
  "state": "Business State",
  "country": "Business Country",
  "postal_code": "12345",
  "industry": "Technology",
  "website": "https://acme.com",
  "founded_date": "2020-01-01",
  "description": "A technology company",
  "social_links": {
    "linkedin": "https://linkedin.com/company/acme",
    "twitter": "https://twitter.com/acme"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Company registered successfully",
  "data": {
    "id": 1,
    "company_name": "Acme Corp",
    "industry": "Technology",
    "website": "https://acme.com",
    "founded_date": "2020-01-01",
    "description": "A technology company",
    "address": "123 Business St",
    "social_links": {
      "linkedin": "https://linkedin.com/company/acme",
      "twitter": "https://twitter.com/acme"
    }
  }
}
```

### Get Company Profile
```http
GET /company/profile
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Company profile retrieved successfully",
  "data": {
    "id": 1,
    "company_name": "Acme Corp",
    "industry": "Technology",
    "website": "https://acme.com",
    "founded_date": "2020-01-01",
    "description": "A technology company",
    "address": "123 Business St",
    "city": "Business City",
    "state": "Business State",
    "country": "Business Country",
    "postal_code": "12345",
    "social_links": {
      "linkedin": "https://linkedin.com/company/acme",
      "twitter": "https://twitter.com/acme"
    },
    "logo_url": "https://cloudinary.com/logo.jpg",
    "banner_url": "https://cloudinary.com/banner.jpg"
  }
}
```

### Update Company Profile
```http
PUT /company/profile
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "company_name": "Updated Acme Corp",
  "industry": "Technology",
  "website": "https://updated-acme.com",
  "description": "An updated technology company",
  "address": "456 Updated St",
  "social_links": {
    "linkedin": "https://linkedin.com/company/updated-acme"
  }
}
```

### Upload Company Image
```http
POST /company/upload-image
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**
- `image`: File (logo or banner image)
- `type`: String ("logo" or "banner")

**Response:**
```json
{
  "success": true,
  "message": "logo uploaded successfully",
  "data": {
    "url": "https://cloudinary.com/uploaded-image.jpg",
    "type": "logo",
    "logo_url": "https://cloudinary.com/uploaded-image.jpg"
  }
}
```

## 📊 Response Format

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
      "field": "email",
      "message": "Email is required"
    }
  ]
}
```

## 🔒 Authentication

All protected endpoints require a JWT token in the Authorization header:

```http
Authorization: Bearer <your-jwt-token>
```

## 📝 Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## 🧪 Testing

### Test Authentication
```bash
# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","full_name":"Test User","gender":"M","mobile_no":"+1234567890"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Test Company Operations
```bash
# Register company (replace TOKEN with actual JWT)
curl -X POST http://localhost:5000/api/company/register \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"company_name":"Test Company","address":"123 Test St","city":"Test City","state":"Test State","country":"Test Country","postal_code":"12345","industry":"Technology"}'
```

## 🔧 Development

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### API Testing with Postman
1. Import the API collection
2. Set up environment variables
3. Run the test suite

## 📈 Rate Limiting

- Authentication endpoints: 5 requests per minute
- Company endpoints: 10 requests per minute
- Image upload: 3 requests per minute

## 🛡️ Security Headers

- CORS enabled for frontend domain
- Helmet security headers
- JWT token expiration: 24 hours
- Password hashing with bcrypt

## 📱 Mobile Support

All endpoints support mobile clients with appropriate headers and CORS configuration.




