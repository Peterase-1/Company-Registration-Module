import request from 'supertest'
import express from 'express'
import authRoutes from '../../routes/auth.js'
import { authenticateToken } from '../../middleware/auth.js'

// Mock the database
jest.mock('../../config/database.js', () => ({
  query: jest.fn()
}))

// Mock JWT
jest.mock('../../utils/jwt.js', () => ({
  generateToken: jest.fn(() => 'mock-jwt-token'),
  verifyToken: jest.fn(() => ({ id: 1, email: 'test@example.com' }))
}))

// Mock bcrypt
jest.mock('bcrypt', () => ({
  hash: jest.fn(() => 'hashed-password'),
  compare: jest.fn(() => true)
}))

// Mock Firebase Admin
jest.mock('../../config/firebase.js', () => ({
  auth: () => ({
    verifyIdToken: jest.fn(() => Promise.resolve({ uid: 'firebase-uid' }))
  })
}))

const app = express()
app.use(express.json())
app.use('/api/auth', authRoutes)

describe('Auth Controller', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('POST /api/auth/register', () => {
    test('should register a new user successfully', async () => {
      const mockPool = require('../../config/database.js')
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

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData)
        .expect(201)

      expect(response.body.success).toBe(true)
      expect(response.body.message).toBe('User registered successfully')
      expect(response.body.data.user.email).toBe('test@example.com')
    })

    test('should return error if user already exists', async () => {
      const mockPool = require('../../config/database.js')
      mockPool.query.mockResolvedValueOnce({ rows: [{ id: 1 }] }) // User exists

      const userData = {
        email: 'existing@example.com',
        password: 'password123',
        full_name: 'Test User',
        gender: 'M',
        mobile_no: '+1234567890'
      }

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData)
        .expect(400)

      expect(response.body.success).toBe(false)
      expect(response.body.message).toBe('User already exists')
    })

    test('should return validation error for invalid data', async () => {
      const userData = {
        email: 'invalid-email',
        password: '123', // Too short
        full_name: '',
        gender: 'X', // Invalid gender
        mobile_no: '123' // Invalid mobile
      }

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData)
        .expect(400)

      expect(response.body.success).toBe(false)
      expect(response.body.message).toBe('Validation failed')
    })
  })

  describe('POST /api/auth/login', () => {
    test('should login user successfully', async () => {
      const mockPool = require('../../config/database.js')
      mockPool.query.mockResolvedValueOnce({
        rows: [{
          id: 1,
          email: 'test@example.com',
          password: 'hashed-password',
          full_name: 'Test User'
        }]
      })

      const loginData = {
        email: 'test@example.com',
        password: 'password123'
      }

      const response = await request(app)
        .post('/api/auth/login')
        .send(loginData)
        .expect(200)

      expect(response.body.success).toBe(true)
      expect(response.body.message).toBe('Login successful')
      expect(response.body.data.user.email).toBe('test@example.com')
      expect(response.body.data.token).toBeDefined()
    })

    test('should return error for invalid credentials', async () => {
      const mockPool = require('../../config/database.js')
      mockPool.query.mockResolvedValueOnce({ rows: [] }) // User not found

      const loginData = {
        email: 'nonexistent@example.com',
        password: 'password123'
      }

      const response = await request(app)
        .post('/api/auth/login')
        .send(loginData)
        .expect(401)

      expect(response.body.success).toBe(false)
      expect(response.body.message).toBe('Invalid credentials')
    })
  })

  describe('GET /api/auth/profile', () => {
    test('should get user profile with valid token', async () => {
      const mockPool = require('../../config/database.js')
      mockPool.query.mockResolvedValueOnce({
        rows: [{
          id: 1,
          email: 'test@example.com',
          full_name: 'Test User',
          is_mail_verified: true,
          is_mo_verified: false
        }]
      })

      const response = await request(app)
        .get('/api/auth/profile')
        .set('Authorization', 'Bearer mock-jwt-token')
        .expect(200)

      expect(response.body.success).toBe(true)
      expect(response.body.data.user.email).toBe('test@example.com')
    })

    test('should return error without token', async () => {
      const response = await request(app)
        .get('/api/auth/profile')
        .expect(401)

      expect(response.body.success).toBe(false)
      expect(response.body.message).toBe('Access denied. No token provided.')
    })
  })
})
