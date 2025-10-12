import express from 'express'
import { body } from 'express-validator'
import {
  registerCompany,
  getCompanyProfile,
  updateCompanyProfile,
  uploadLogo,
  uploadBanner,
  uploadImage
} from '../controllers/companyController.js'
import { authenticateToken } from '../middleware/auth.js'
import { validateRequest } from '../middleware/validateRequest.js'
import { upload } from '../middleware/upload.js'

const router = express.Router()

// All routes require authentication
router.use(authenticateToken)

// Register company
router.post('/register', [
  body('company_name').notEmpty().trim(),
  body('address').notEmpty().trim(),
  body('city').notEmpty().trim(),
  body('state').notEmpty().trim(),
  body('country').notEmpty().trim(),
  body('postal_code').notEmpty().trim(),
  body('industry').notEmpty().trim(),
  body('website').optional().isURL(),
  body('founded_date').optional().isISO8601(),
  body('description').optional().trim()
], validateRequest, registerCompany)

// Get company profile
router.get('/profile', getCompanyProfile)

// Update company profile
router.put('/profile', [
  body('company_name').optional().notEmpty().trim(),
  body('address').optional().notEmpty().trim(),
  body('city').optional().notEmpty().trim(),
  body('state').optional().notEmpty().trim(),
  body('country').optional().notEmpty().trim(),
  body('postal_code').optional().notEmpty().trim(),
  body('industry').optional().notEmpty().trim(),
  body('website').optional().isURL(),
  body('founded_date').optional().isISO8601(),
  body('description').optional().trim(),
  body('social_links').optional().isObject()
], validateRequest, updateCompanyProfile)

// Upload company logo
router.post('/upload-logo', upload.single('logo'), uploadLogo)

// Upload company banner
router.post('/upload-banner', upload.single('banner'), uploadBanner)

// Upload general image (for any company image)
router.post('/upload-image', upload.single('image'), uploadImage)

export default router
