import express from 'express'
import { body } from 'express-validator'
import { register, login, verifyEmail, verifyMobile } from '../controllers/authController.js'
import { validateRequest } from '../middleware/validateRequest.js'

const router = express.Router()

// Register route
router.post('/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('full_name').notEmpty().trim(),
  body('gender').isIn(['m', 'f', 'o']),
  body('mobile_no').isLength({ min: 10, max: 20 }),
  body('signup_type').isIn(['e'])
], validateRequest, register)

// Login route
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty()
], validateRequest, login)

// Verify email route
router.get('/verify-email', verifyEmail)

// Verify mobile route
router.post('/verify-mobile', [
  body('mobile_no').isLength({ min: 10, max: 20 }),
  body('otp').isLength({ min: 6, max: 6 })
], validateRequest, verifyMobile)

export default router
