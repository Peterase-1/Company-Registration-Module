# Company Registration & Verification Module

A comprehensive full-stack application for company registration, profile management, and verification system with Firebase authentication, PostgreSQL database, and Cloudinary image storage.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 15+
- Firebase Project
- Cloudinary Account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd company-registration-module
   ```

2. **Install dependencies**
   ```bash
   # Frontend
   cd frontend
   npm install
   
   # Backend
   cd ../backend
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Copy environment files
   cp backend/env.example backend/.env
   
   # Configure your environment variables
   # See docs/setup/ for detailed setup guides
   ```

4. **Database Setup**
   ```bash
   # Run the database setup script
   node backend/database/company_db.sql
   ```

5. **Start Development**
   ```bash
   # Backend (Terminal 1)
   cd backend
   npm run dev
   
   # Frontend (Terminal 2)
   cd frontend
   npm run dev
   ```

## 📁 Project Structure

```
company-registration-module/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── store/           # Redux store and slices
│   │   ├── api/             # API service functions
│   │   ├── utils/           # Utility functions
│   │   └── styles/          # Global styles
│   ├── tests/               # Frontend tests
│   └── package.json
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Custom middleware
│   │   ├── routes/          # API routes
│   │   ├── config/          # Configuration files
│   │   └── utils/           # Utility functions
│   ├── tests/               # Backend tests
│   ├── database/            # Database schema and migrations
│   └── package.json
├── docs/                    # Documentation
│   ├── setup/               # Setup and configuration guides
│   ├── development/         # Development guides
│   ├── testing/             # Testing documentation
│   ├── deployment/          # Deployment guides
│   └── api/                 # API documentation
└── assets/                  # Project assets and images
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **Material-UI** - Component library
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **React Hook Form** - Form handling
- **Axios** - HTTP client
- **Jest & React Testing Library** - Testing

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **Firebase Admin** - Authentication
- **Cloudinary** - Image storage
- **JWT** - Token authentication
- **Jest & Supertest** - Testing

## 📚 Documentation

### Setup Guides
- [Database Setup](docs/setup/DATABASE_SETUP_QUICK.md)
- [Firebase Configuration](docs/setup/FIREBASE_QUICK_ACTION.md)
- [Cloudinary Setup](docs/setup/CLOUDINARY_SETUP_GUIDE.md)

### Development
- [Quick Start Guide](docs/development/QUICK_START.md)
- [UI Design Specifications](docs/development/UI_DESIGN_SPECIFICATIONS.md)

### Testing
- [Testing Implementation Guide](docs/testing/TESTING.md)

### Deployment
- [Project Status](docs/deployment/PROJECT_STATUS.md)
- [Next Steps](docs/deployment/NEXT_STEPS.md)

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm test                 # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report
```

### Backend Tests
```bash
cd backend
npm test                 # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report
npm run test:integration # Integration tests
```

## 🚀 Features

### ✅ Implemented
- **User Authentication** - Registration, login, JWT tokens
- **Company Registration** - Multi-step company profile creation
- **Profile Management** - Update company information
- **Image Upload** - Logo and banner uploads via Cloudinary
- **Form Validation** - Frontend and backend validation
- **Responsive Design** - Mobile-friendly interface
- **Testing Suite** - Comprehensive test coverage

### 🔄 In Progress
- **Email Verification** - Firebase email verification
- **Mobile Verification** - Phone number verification
- **Advanced Features** - Additional company features

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/verify-mobile` - Mobile verification

### Company
- `POST /api/company/register` - Company registration
- `GET /api/company/profile` - Get company profile
- `PUT /api/company/profile` - Update company profile
- `POST /api/company/upload-image` - Upload images

## 🔧 Development

### Code Quality
- ESLint configuration for code linting
- Prettier for code formatting
- Jest for testing
- Comprehensive test coverage

### Git Workflow
- Feature branches for new development
- Pull requests for code review
- Automated testing on commits

## 📈 Performance

### Frontend
- Code splitting with React.lazy
- Optimized bundle size
- Material-UI tree shaking
- Image optimization

### Backend
- Database query optimization
- JWT token caching
- Cloudinary image optimization
- Error handling middleware

## 🛡️ Security

- JWT token authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS configuration
- Helmet security headers

## 📱 Mobile Support

- Responsive design
- Touch-friendly interface
- Mobile-optimized forms
- Progressive Web App features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the documentation in `docs/`
- Review the test files for examples
- Create an issue for bugs or feature requests

---

**Built with ❤️ for BlueStock FinTech Internship**