import express from 'express'
import { body } from 'express-validator'
import { register, login, verifyEmail, verifyMobile, sendMobileOTP, clearDatabase, getUserProfile, updateUserProfile, uploadProfilePicture } from '../controllers/authController.js'
import { validateRequest } from '../middleware/validateRequest.js'
import { authenticateToken } from '../middleware/auth.js'
import { upload } from '../middleware/upload.js'
import pool from '../config/database.js'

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

// Send OTP to mobile route
router.post('/send-otp', [
  body('mobile_no').isLength({ min: 10, max: 20 })
], validateRequest, sendMobileOTP)

// Verify mobile route
router.post('/verify-mobile', [
  body('mobile_no').isLength({ min: 10, max: 20 }),
  body('otp').isLength({ min: 6, max: 6 })
], validateRequest, verifyMobile)

// Clear database route (for development only)
router.delete('/clear-database', clearDatabase)

// Get user profile route (protected)
router.get('/profile', authenticateToken, getUserProfile)

// Update user profile route (protected)
router.put('/profile', [
  body('full_name').optional().trim(),
  body('gender').optional().isIn(['M', 'F', 'O']),
  body('mobile_no').optional().isLength({ min: 10, max: 20 })
], validateRequest, authenticateToken, updateUserProfile)

// Upload profile picture route (protected)
router.post('/profile-picture', authenticateToken, upload.single('profilePicture'), uploadProfilePicture)

// Manual email verification for testing
router.post('/verify-email-manual', async (req, res) => {
  try {
    const { email } = req.body
    const result = await pool.query(
      'UPDATE users SET is_mail_verified = true WHERE email = $1',
      [email]
    )

    if (result.rowCount > 0) {
      res.json({
        success: true,
        message: 'Email verified successfully'
      })
    } else {
      res.json({
        success: false,
        message: 'User not found'
      })
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error verifying email',
      error: error.message
    })
  }
})

export default router
