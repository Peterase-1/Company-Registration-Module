# Development Guide

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL 15+
- Git
- Code editor (VS Code recommended)

### Initial Setup

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd company-registration-module
   
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

2. **Environment Configuration**
   ```bash
   # Copy environment template
   cp backend/env.example backend/.env
   
   # Configure your environment variables
   # See docs/setup/ for detailed configuration
   ```

3. **Database Setup**
   ```bash
   # Create database
   createdb company_db
   
   # Run schema
   psql company_db < backend/database/company_db.sql
   ```

## 🏗️ Project Architecture

### Frontend Structure
```
frontend/src/
├── components/          # Reusable UI components
│   ├── FormStep.jsx    # Multi-step form component
│   ├── ImageUploader.jsx # Image upload component
│   ├── ProtectedRoute.jsx # Route protection
│   └── RichTextEditor.jsx # Rich text editor
├── pages/              # Page components
│   ├── Login.jsx       # Login page
│   ├── Register.jsx   # Registration page
│   ├── Dashboard.jsx  # Main dashboard
│   └── CompanyRegistration.jsx # Company setup
├── store/              # Redux store
│   ├── index.js       # Store configuration
│   └── slices/        # Redux slices
│       ├── authSlice.js # Authentication state
│       └── companySlice.js # Company state
├── api/                # API service functions
│   ├── auth.js        # Authentication API
│   └── company.js     # Company API
├── utils/              # Utility functions
│   ├── validation.js  # Form validation
│   └── countryCodes.js # Country data
└── styles/             # Global styles
    └── index.css      # Main stylesheet
```

### Backend Structure
```
backend/src/
├── controllers/        # Route controllers
│   ├── authController.js    # Authentication logic
│   └── companyController.js  # Company logic
├── middleware/         # Custom middleware
│   ├── auth.js        # JWT authentication
│   ├── upload.js      # File upload handling
│   └── validateRequest.js # Request validation
├── routes/            # API routes
│   ├── auth.js        # Authentication routes
│   └── company.js     # Company routes
├── config/            # Configuration files
│   ├── database.js    # Database connection
│   ├── firebase.js    # Firebase config
│   └── cloudinary.js  # Cloudinary config
├── utils/             # Utility functions
│   └── jwt.js         # JWT utilities
└── server.js          # Main server file
```

## 🛠️ Development Workflow

### 1. Feature Development

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
# Add tests
# Commit changes
git add .
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/new-feature
```

### 2. Code Quality

```bash
# Frontend linting
cd frontend
npm run lint

# Backend linting
cd backend
npm run lint

# Run tests
npm test
```

### 3. Testing

```bash
# Frontend tests
cd frontend
npm test                 # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report

# Backend tests
cd backend
npm test                 # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report
npm run test:integration # Integration tests
```

## 🎨 UI Development

### Component Guidelines

1. **Use Material-UI Components**
   ```jsx
   import { Button, TextField, Box } from '@mui/material'
   ```

2. **Follow Design System**
   - Colors: Blue (#1976d2), White, Black, Gray (#e0e0e0)
   - Typography: Inter font family
   - Spacing: 8px grid system

3. **Responsive Design**
   ```jsx
   <Box sx={{ 
     display: { xs: 'block', md: 'flex' },
     gap: 2 
   }}>
   ```

### Form Development

1. **Use React Hook Form**
   ```jsx
   import { useForm } from 'react-hook-form'
   
   const { register, handleSubmit, formState: { errors } } = useForm()
   ```

2. **Validation**
   ```jsx
   <TextField
     {...register('email', { 
       required: 'Email is required',
       pattern: {
         value: /^\S+@\S+$/i,
         message: 'Invalid email format'
       }
     })}
     error={!!errors.email}
     helperText={errors.email?.message}
   />
   ```

## 🔧 Backend Development

### API Development

1. **Controller Structure**
   ```javascript
   export const createController = async (req, res, next) => {
     try {
       // Validation
       // Business logic
       // Database operations
       // Response
     } catch (error) {
       next(error)
     }
   }
   ```

2. **Middleware Usage**
   ```javascript
   router.post('/endpoint', [
     authenticateToken,
     validateRequest,
     controller
   ])
   ```

3. **Error Handling**
   ```javascript
   // Use try-catch in controllers
   // Use error middleware
   // Return consistent error format
   ```

### Database Operations

1. **Query Structure**
   ```javascript
   const result = await pool.query(
     'SELECT * FROM table WHERE condition = $1',
     [parameter]
   )
   ```

2. **Transaction Handling**
   ```javascript
   const client = await pool.connect()
   try {
     await client.query('BEGIN')
     // Multiple operations
     await client.query('COMMIT')
   } catch (error) {
     await client.query('ROLLBACK')
     throw error
   } finally {
     client.release()
   }
   ```

## 🧪 Testing Guidelines

### Frontend Testing

1. **Component Tests**
   ```jsx
   import { render, screen, fireEvent } from '@testing-library/react'
   import { Provider } from 'react-redux'
   
   test('renders component correctly', () => {
     renderWithProviders(<Component />)
     expect(screen.getByText('Expected Text')).toBeInTheDocument()
   })
   ```

2. **Redux Tests**
   ```javascript
   import authSlice, { loginUser } from '../authSlice'
   
   test('handles login success', () => {
     const action = { type: loginUser.fulfilled.type, payload: mockData }
     const state = authSlice(initialState, action)
     expect(state.isAuthenticated).toBe(true)
   })
   ```

### Backend Testing

1. **API Tests**
   ```javascript
   import request from 'supertest'
   import app from '../app'
   
   test('should create resource', async () => {
     const response = await request(app)
       .post('/api/endpoint')
       .send(mockData)
       .expect(201)
     
     expect(response.body.success).toBe(true)
   })
   ```

2. **Integration Tests**
   ```javascript
   test('complete user flow', async () => {
     // Register user
     // Login user
     // Create company
     // Update company
   })
   ```

## 📦 Package Management

### Adding Dependencies

```bash
# Frontend
cd frontend
npm install package-name

# Backend
cd backend
npm install package-name
```

### Updating Dependencies

```bash
# Check for updates
npm outdated

# Update packages
npm update

# Update major versions
npm install package-name@latest
```

## 🔍 Debugging

### Frontend Debugging

1. **React DevTools**
   - Install browser extension
   - Inspect component state
   - Debug Redux state

2. **Console Debugging**
   ```javascript
   console.log('Debug info:', data)
   console.table(arrayData)
   ```

### Backend Debugging

1. **Server Logs**
   ```javascript
   console.log('Request data:', req.body)
   console.error('Error occurred:', error)
   ```

2. **Database Debugging**
   ```javascript
   const result = await pool.query(query, params)
   console.log('Query result:', result.rows)
   ```

## 🚀 Performance Optimization

### Frontend Optimization

1. **Code Splitting**
   ```jsx
   const LazyComponent = React.lazy(() => import('./Component'))
   ```

2. **Memoization**
   ```jsx
   const MemoizedComponent = React.memo(Component)
   ```

3. **Bundle Analysis**
   ```bash
   npm run build
   npx vite-bundle-analyzer dist
   ```

### Backend Optimization

1. **Database Indexing**
   ```sql
   CREATE INDEX idx_users_email ON users(email)
   ```

2. **Query Optimization**
   ```javascript
   // Use specific columns
   SELECT id, name FROM users WHERE email = $1
   ```

## 📝 Documentation

### Code Documentation

1. **JSDoc Comments**
   ```javascript
   /**
    * Creates a new user account
    * @param {Object} userData - User information
    * @param {string} userData.email - User email
    * @param {string} userData.password - User password
    * @returns {Promise<Object>} Created user object
    */
   export const createUser = async (userData) => {
     // Implementation
   }
   ```

2. **README Updates**
   - Update feature lists
   - Add new endpoints
   - Update setup instructions

## 🔄 Git Workflow

### Branch Naming
- `feature/feature-name`
- `bugfix/issue-description`
- `hotfix/critical-fix`

### Commit Messages
- `feat: add new feature`
- `fix: resolve bug`
- `docs: update documentation`
- `test: add test coverage`

### Pull Request Process
1. Create feature branch
2. Make changes with tests
3. Run linting and tests
4. Create pull request
5. Code review
6. Merge to main

## 🎯 Best Practices

### Code Quality
- Write clean, readable code
- Use meaningful variable names
- Add comments for complex logic
- Follow consistent formatting

### Security
- Validate all inputs
- Use parameterized queries
- Implement proper authentication
- Handle errors gracefully

### Performance
- Optimize database queries
- Use appropriate data structures
- Implement caching where needed
- Monitor application performance

---

**Happy Coding! 🚀**




