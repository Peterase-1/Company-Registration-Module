import request from 'supertest'
import express from 'express'
import authRoutes from '../../routes/auth.js'
import companyRoutes from '../../routes/company.js'

// Mock the database
const mockPool = {
  query: jest.fn()
}
jest.mock('../../config/database.js', () => mockPool)

// Mock JWT
jest.mock('../../utils/jwt.js', () => ({
  generateToken: jest.fn((payload) => `mock-jwt-token-${payload.id}`),
  verifyToken: jest.fn((token) => {
    if (token === 'mock-jwt-token-1') {
      return { id: 1, email: 'test@example.com' }
    }
    throw new Error('Invalid token')
  })
}))

// Mock bcrypt
jest.mock('bcrypt', () => ({
  hash: jest.fn(() => 'hashed-password'),
  compare: jest.fn(() => true)
}))

const app = express()
app.use(express.json())
app.use('/api/auth', authRoutes)
app.use('/api/company', companyRoutes)

describe('Authentication Flow Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Complete User Registration and Company Setup Flow', () => {
    test('should complete full user registration and company setup', async () => {
      // Step 1: Register user
      mockPool.query
        .mockResolvedValueOnce({ rows: [] }) // Check if user exists
        .mockResolvedValueOnce({ rows: [{ id: 1, email: 'test@example.com' }] }) // Insert user

      const userData = {
        email: 'test@example.com',
        password: 'password123',
        full_name: 'Test User',
        gender: 'M',
        mobile_no: '+1234567890'
      }

      const registerResponse = await request(app)
        .post('/api/auth/register')
        .send(userData)
        .expect(201)

      expect(registerResponse.body.success).toBe(true)
      const token = registerResponse.body.data.token

      // Step 2: Get user profile
      mockPool.query.mockResolvedValueOnce({
        rows: [{
          id: 1,
          email: 'test@example.com',
          full_name: 'Test User',
          is_mail_verified: false,
          is_mo_verified: false
        }]
      })

      const profileResponse = await request(app)
        .get('/api/auth/profile')
        .set('Authorization', `Bearer ${token}`)
        .expect(200)

      expect(profileResponse.body.success).toBe(true)
      expect(profileResponse.body.data.user.email).toBe('test@example.com')

      // Step 3: Register company
      mockPool.query
        .mockResolvedValueOnce({ rows: [] }) // Check if company exists
        .mockResolvedValueOnce({ rows: [{ id: 1, company_name: 'Test Company' }] }) // Insert company

      const companyData = {
        company_name: 'Test Company',
        address: '123 Test St',
        city: 'Test City',
        state: 'Test State',
        country: 'Test Country',
        postal_code: '12345',
        industry: 'Technology',
        website: 'https://testcompany.com',
        founded_date: '2020-01-01',
        description: 'A test company',
        social_links: {
          linkedin: 'https://linkedin.com/company/test'
        }
      }

      const companyResponse = await request(app)
        .post('/api/company/register')
        .set('Authorization', `Bearer ${token}`)
        .send(companyData)
        .expect(201)

      expect(companyResponse.body.success).toBe(true)
      expect(companyResponse.body.data.company_name).toBe('Test Company')

      // Step 4: Get company profile
      mockPool.query.mockResolvedValueOnce({
        rows: [{
          id: 1,
          company_name: 'Test Company',
          industry_type: 'Technology',
          company_website: 'https://testcompany.com',
          year_of_establishment: '2020-01-01',
          about_company: 'A test company',
          address: '123 Test St',
          social_links: { linkedin: 'https://linkedin.com/company/test' },
          logo_url: null,
          banner_url: null
        }]
      })

      const getCompanyResponse = await request(app)
        .get('/api/company/profile')
        .set('Authorization', `Bearer ${token}`)
        .expect(200)

      expect(getCompanyResponse.body.success).toBe(true)
      expect(getCompanyResponse.body.data.company_name).toBe('Test Company')
    })
  })

  describe('Login and Access Protected Resources Flow', () => {
    test('should login and access protected company resources', async () => {
      // Step 1: Login
      mockPool.query.mockResolvedValueOnce({
        rows: [{
          id: 1,
          email: 'test@example.com',
          password: 'hashed-password',
          full_name: 'Test User'
        }]
      })

      const loginResponse = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'password123'
        })
        .expect(200)

      expect(loginResponse.body.success).toBe(true)
      const token = loginResponse.body.data.token

      // Step 2: Access protected company profile
      mockPool.query.mockResolvedValueOnce({
        rows: [{
          id: 1,
          company_name: 'Test Company',
          industry_type: 'Technology',
          company_website: 'https://testcompany.com',
          year_of_establishment: '2020-01-01',
          about_company: 'A test company',
          address: '123 Test St',
          social_links: { linkedin: 'https://linkedin.com/company/test' },
          logo_url: 'https://example.com/logo.jpg',
          banner_url: 'https://example.com/banner.jpg'
        }]
      })

      const companyResponse = await request(app)
        .get('/api/company/profile')
        .set('Authorization', `Bearer ${token}`)
        .expect(200)

      expect(companyResponse.body.success).toBe(true)
      expect(companyResponse.body.data.company_name).toBe('Test Company')
    })

    test('should reject access without valid token', async () => {
      const response = await request(app)
        .get('/api/company/profile')
        .expect(401)

      expect(response.body.success).toBe(false)
      expect(response.body.message).toBe('Access denied. No token provided.')
    })

    test('should reject access with invalid token', async () => {
      const response = await request(app)
        .get('/api/company/profile')
        .set('Authorization', 'Bearer invalid-token')
        .expect(401)

      expect(response.body.success).toBe(false)
      expect(response.body.message).toBe('Access denied. Invalid token.')
    })
  })

  describe('Company Profile Update Flow', () => {
    test('should update company profile successfully', async () => {
      // Mock successful update
      mockPool.query.mockResolvedValueOnce({
        rows: [{
          id: 1,
          company_name: 'Updated Company',
          industry_type: 'Technology',
          company_website: 'https://updatedcompany.com',
          year_of_establishment: '2020-01-01',
          about_company: 'An updated company',
          address: '456 Updated St',
          social_links: { linkedin: 'https://linkedin.com/company/updated' },
          logo_url: 'https://example.com/logo.jpg',
          banner_url: 'https://example.com/banner.jpg'
        }]
      })

      const updateData = {
        company_name: 'Updated Company',
        industry: 'Technology',
        website: 'https://updatedcompany.com',
        description: 'An updated company',
        address: '456 Updated St',
        social_links: {
          linkedin: 'https://linkedin.com/company/updated'
        }
      }

      const response = await request(app)
        .put('/api/company/profile')
        .set('Authorization', 'Bearer mock-jwt-token-1')
        .send(updateData)
        .expect(200)

      expect(response.body.success).toBe(true)
      expect(response.body.message).toBe('Company profile updated successfully')
      expect(response.body.data.company_name).toBe('Updated Company')
    })
  })
})
