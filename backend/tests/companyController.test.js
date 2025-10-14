import request from 'supertest'
import express from 'express'
import companyRoutes from '../../routes/company.js'
import { authenticateToken } from '../../middleware/auth.js'

// Mock the database
jest.mock('../../config/database.js', () => ({
  query: jest.fn()
}))

// Mock Cloudinary
jest.mock('../../config/cloudinary.js', () => ({
  uploader: {
    upload: jest.fn(() => Promise.resolve({
      secure_url: 'https://cloudinary.com/test-image.jpg'
    }))
  }
}))

// Mock multer
jest.mock('multer', () => {
  const multer = () => ({
    single: () => (req, res, next) => {
      req.file = {
        fieldname: 'image',
        originalname: 'test.jpg',
        filename: 'test.jpg',
        path: '/tmp/test.jpg'
      }
      next()
    }
  })
  multer.diskStorage = jest.fn()
  multer.memoryStorage = jest.fn()
  return multer
}))

const app = express()
app.use(express.json())
app.use('/api/company', companyRoutes)

describe('Company Controller', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('POST /api/company/register', () => {
    test('should register company successfully', async () => {
      const mockPool = require('../../config/database.js')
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

      const response = await request(app)
        .post('/api/company/register')
        .set('Authorization', 'Bearer mock-jwt-token')
        .send(companyData)
        .expect(201)

      expect(response.body.success).toBe(true)
      expect(response.body.message).toBe('Company registered successfully')
      expect(response.body.data.company_name).toBe('Test Company')
    })

    test('should return error if company already exists', async () => {
      const mockPool = require('../../config/database.js')
      mockPool.query.mockResolvedValueOnce({ rows: [{ id: 1 }] }) // Company exists

      const companyData = {
        company_name: 'Existing Company',
        address: '123 Test St',
        city: 'Test City',
        state: 'Test State',
        country: 'Test Country',
        postal_code: '12345',
        industry: 'Technology'
      }

      const response = await request(app)
        .post('/api/company/register')
        .set('Authorization', 'Bearer mock-jwt-token')
        .send(companyData)
        .expect(400)

      expect(response.body.success).toBe(false)
      expect(response.body.message).toBe('Company profile already exists for this user')
    })
  })

  describe('GET /api/company/profile', () => {
    test('should get company profile successfully', async () => {
      const mockPool = require('../../config/database.js')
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

      const response = await request(app)
        .get('/api/company/profile')
        .set('Authorization', 'Bearer mock-jwt-token')
        .expect(200)

      expect(response.body.success).toBe(true)
      expect(response.body.data.company_name).toBe('Test Company')
      expect(response.body.data.industry).toBe('Technology')
    })

    test('should return error if company not found', async () => {
      const mockPool = require('../../config/database.js')
      mockPool.query.mockResolvedValueOnce({ rows: [] }) // No company found

      const response = await request(app)
        .get('/api/company/profile')
        .set('Authorization', 'Bearer mock-jwt-token')
        .expect(404)

      expect(response.body.success).toBe(false)
      expect(response.body.message).toBe('Company profile not found')
    })
  })

  describe('PUT /api/company/profile', () => {
    test('should update company profile successfully', async () => {
      const mockPool = require('../../config/database.js')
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
        .set('Authorization', 'Bearer mock-jwt-token')
        .send(updateData)
        .expect(200)

      expect(response.body.success).toBe(true)
      expect(response.body.message).toBe('Company profile updated successfully')
      expect(response.body.data.company_name).toBe('Updated Company')
    })

    test('should return error if company not found for update', async () => {
      const mockPool = require('../../config/database.js')
      mockPool.query.mockResolvedValueOnce({ rows: [] }) // No company found

      const updateData = {
        company_name: 'Updated Company',
        industry: 'Technology'
      }

      const response = await request(app)
        .put('/api/company/profile')
        .set('Authorization', 'Bearer mock-jwt-token')
        .send(updateData)
        .expect(404)

      expect(response.body.success).toBe(false)
      expect(response.body.message).toBe('Company profile not found')
    })
  })

  describe('POST /api/company/upload-image', () => {
    test('should upload image successfully', async () => {
      const mockPool = require('../../config/database.js')
      mockPool.query.mockResolvedValueOnce({ rows: [{ id: 1 }] }) // Company exists

      const response = await request(app)
        .post('/api/company/upload-image')
        .set('Authorization', 'Bearer mock-jwt-token')
        .field('type', 'logo')
        .attach('image', Buffer.from('fake-image-data'), 'test.jpg')
        .expect(200)

      expect(response.body.success).toBe(true)
      expect(response.body.message).toBe('logo uploaded successfully')
      expect(response.body.data.url).toBeDefined()
    })

    test('should return error if no file uploaded', async () => {
      // Mock multer to not add file
      jest.doMock('multer', () => {
        const multer = () => ({
          single: () => (req, res, next) => {
            req.file = undefined
            next()
          }
        })
        return multer
      })

      const response = await request(app)
        .post('/api/company/upload-image')
        .set('Authorization', 'Bearer mock-jwt-token')
        .field('type', 'logo')
        .expect(400)

      expect(response.body.success).toBe(false)
      expect(response.body.message).toBe('No file uploaded')
    })
  })
})
