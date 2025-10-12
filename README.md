# Company Registration Module

A full-stack web application for company registration and profile management, built with React, Node.js, and PostgreSQL.

## 🚀 Features

- **User Authentication**: Firebase-based email/password authentication with mobile OTP verification
- **Multi-step Company Registration**: Beautiful multi-step form matching Figma designs
- **Company Profile Management**: Complete CRUD operations for company profiles
- **Image Upload**: Logo and banner upload with Cloudinary integration
- **Responsive Design**: Mobile-first design with Material-UI components
- **Security**: JWT authentication, input validation, and secure headers

## 🛠️ Tech Stack

### Frontend
- **React 19** with Vite
- **Material-UI** for components
- **Redux Toolkit** for state management
- **React Hook Form** for form handling
- **React Router** for navigation
- **React Toastify** for notifications

### Backend
- **Node.js** with Express
- **PostgreSQL** database
- **Firebase** for authentication
- **Cloudinary** for image storage
- **JWT** for session management
- **Multer** for file uploads

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v15 or higher)
- Firebase project
- Cloudinary account

## 🚀 Quick Start

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Database Setup

```bash
# Create PostgreSQL database
createdb company_registration

# Import the database schema
psql -d company_registration -f backend/database/company_db.sql
```

### 3. Environment Configuration

Create `.env` files in both `backend/` and `frontend/` directories:

#### Backend `.env`
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_registration
DB_USER=postgres
DB_PASSWORD=your_password

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=90d

# Firebase
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your_client_email

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

#### Frontend `.env`
```env
VITE_API_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
```

### 4. Start the Application

```bash
# Start backend server
cd backend
npm run dev

# Start frontend server (in a new terminal)
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📁 Project Structure

```
company-registration-module/
├── backend/
│   ├── src/
│   │   ├── controllers/     # API route handlers
│   │   ├── middleware/      # Authentication, validation
│   │   ├── routes/         # API routes
│   │   ├── config/         # Database, Firebase, Cloudinary
│   │   ├── utils/          # JWT, helpers
│   │   └── server.js       # Main server file
│   ├── database/           # SQL schema files
│   └── uploads/            # Local file storage
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── store/          # Redux store
│   │   ├── api/            # API service functions
│   │   └── styles/         # Global styles
│   └── public/             # Static assets
└── docs/                   # Documentation
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/verify-email` - Email verification
- `POST /api/auth/verify-mobile` - Mobile OTP verification

### Company Management
- `POST /api/company/register` - Company registration
- `GET /api/company/profile` - Get company profile
- `PUT /api/company/profile` - Update company profile
- `POST /api/company/upload-logo` - Upload company logo
- `POST /api/company/upload-banner` - Upload company banner

## 🎨 Design System

The application follows a comprehensive design system with:
- **Colors**: HSL color palette with primary blue (#1976d2)
- **Typography**: Consistent font sizes and weights
- **Spacing**: 8px grid system
- **Components**: Material-UI with custom styling
- **Responsive**: Mobile-first approach

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: 90-day token validity
- **Input Validation**: express-validator for all inputs
- **CORS**: Configured for frontend origins
- **Helmet**: Security headers
- **SQL Injection Protection**: Parameterized queries

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📱 Mobile Responsiveness

The application is fully responsive with:
- Mobile-first design approach
- Touch-friendly interface
- Optimized form layouts
- Responsive image uploads

## 🚀 Deployment

### Backend Deployment
1. Set up PostgreSQL database
2. Configure environment variables
3. Deploy to your preferred platform (Heroku, AWS, etc.)

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy to static hosting (Vercel, Netlify, etc.)

## 📚 Documentation

- [API Documentation](./docs/API_DOCUMENTATION.md)
- [Database Schema](./docs/DATABASE_SCHEMA.md)
- [Design System Guide](./docs/DESIGN_SYSTEM_GUIDE.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is proprietary and confidential. All rights reserved.

## 📞 Support

For technical support or questions, contact the development team.

---

**Note**: This project is part of a confidential internship assignment. Please ensure all code and documentation remain secure and are not shared publicly.