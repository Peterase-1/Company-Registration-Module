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
  // Required fields
  body('company_name')
    .notEmpty()
    .withMessage('Company name is required')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Company name must be between 2 and 100 characters'),

  body('address')
    .notEmpty()
    .withMessage('Address is required')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Address must be between 5 and 200 characters'),

  body('city')
    .notEmpty()
    .withMessage('City is required')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('City must be between 2 and 50 characters'),

  body('state')
    .notEmpty()
    .withMessage('State is required')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('State must be between 2 and 50 characters'),

  body('country')
    .notEmpty()
    .withMessage('Country is required')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Country must be between 2 and 50 characters'),

  body('postal_code')
    .notEmpty()
    .withMessage('Postal code is required')
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage('Postal code must be between 3 and 20 characters'),

  body('industry')
    .notEmpty()
    .withMessage('Industry is required')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Industry must be between 2 and 50 characters'),

  // Optional fields with validation
  body('website')
    .optional()
    .isURL()
    .withMessage('Website must be a valid URL'),

  body('founded_date')
    .optional()
    .isISO8601()
    .withMessage('Founded date must be a valid date'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be less than 1000 characters'),

  // Social links validation
  body('social_links.linkedin')
    .optional()
    .isURL()
    .withMessage('LinkedIn must be a valid URL'),

  body('social_links.twitter')
    .optional()
    .isURL()
    .withMessage('Twitter must be a valid URL'),

  body('social_links.facebook')
    .optional()
    .isURL()
    .withMessage('Facebook must be a valid URL'),

  body('social_links.instagram')
    .optional()
    .isURL()
    .withMessage('Instagram must be a valid URL')
], validateRequest, registerCompany)

// Get company profile
router.get('/profile', getCompanyProfile)

// Update company profile
router.put('/profile', [
  body('company_name').optional().notEmpty().trim(),
  body('address').optional().notEmpty().trim(),
  body('city').optional().trim(),
  body('state').optional().trim(),
  body('country').optional().trim(),
  body('postal_code').optional().trim(),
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
