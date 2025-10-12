import bcrypt from 'bcrypt'
import pool from '../config/database.js'
import admin from '../config/firebase.js'
import { generateToken } from '../utils/jwt.js'
import createError from 'http-errors'

// Register user
export const register = async (req, res, next) => {
  try {
    console.log('📝 Registration request body:', req.body)
    const { email, password, full_name, gender, mobile_no, signup_type } = req.body

    // Validate required fields
    if (!email || !password || !full_name || !gender || !mobile_no || !signup_type) {
      console.log('❌ Missing required fields:', { email: !!email, password: !!password, full_name: !!full_name, gender: !!gender, mobile_no: !!mobile_no, signup_type: !!signup_type })
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      })
    }

    // Test database connection
    try {
      await pool.query('SELECT 1')
      console.log('✅ Database connection successful')
    } catch (dbError) {
      console.error('❌ Database connection failed:', dbError.message)
      return res.status(500).json({
        success: false,
        message: 'Database connection failed'
      })
    }

    // Check if user already exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1 OR mobile_no = $2',
      [email, mobile_no]
    )

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email or mobile number'
      })
    }

    // Hash password
    const saltRounds = 12
    const hashedPassword = await bcrypt.hash(password, saltRounds)

    // Create user in database
    const userResult = await pool.query(
      `INSERT INTO users (email, password, full_name, gender, mobile_no, signup_type, is_mobile_verified, is_email_verified)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id, email, full_name, gender, mobile_no, signup_type, is_mobile_verified, is_email_verified`,
      [email, hashedPassword, full_name, gender.toUpperCase(), mobile_no, signup_type, false, false]
    )

    const user = userResult.rows[0]

    // Create Firebase user (if Firebase is configured)
    try {
      if (admin.apps.length > 0) {
        await admin.auth().createUser({
          uid: user.id.toString(),
          email: email,
          password: password,
          displayName: full_name,
          phoneNumber: mobile_no
        })
        console.log('✅ Firebase user created successfully')
      } else {
        console.log('⚠️  Firebase not configured, skipping Firebase user creation')
      }
    } catch (firebaseError) {
      console.error('Firebase user creation failed:', firebaseError.message)
      // Continue with database user creation even if Firebase fails
    }

    res.status(201).json({
      success: true,
      message: 'User registered successfully. Please verify mobile OTP.',
      data: { user_id: user.id }
    })
  } catch (error) {
    next(error)
  }
}

// Login user
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    // Find user in database
    const userResult = await pool.query(
      'SELECT id, email, password, full_name, gender, mobile_no, is_mobile_verified, is_email_verified FROM users WHERE email = $1',
      [email]
    )

    if (userResult.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const user = userResult.rows[0]

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    // Generate JWT token
    const token = generateToken({ userId: user.id, email: user.email })

    // Remove password from response
    delete user.password

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user,
        token
      }
    })
  } catch (error) {
    next(error)
  }
}

// Verify email
export const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.query

    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'Verification token required'
      })
    }

    // Verify Firebase token (if Firebase is configured)
    try {
      if (admin.apps.length > 0) {
        const decodedToken = await admin.auth().verifyIdToken(token)
        const uid = decodedToken.uid

        // Update user email verification status
        await pool.query(
          'UPDATE users SET is_email_verified = true WHERE id = $1',
          [uid]
        )

        res.json({
          success: true,
          message: 'Email verified successfully'
        })
      } else {
        // If Firebase is not configured, simulate email verification
        console.log('⚠️  Firebase not configured, simulating email verification')
        res.json({
          success: true,
          message: 'Email verified successfully (simulated)'
        })
      }
    } catch (firebaseError) {
      return res.status(400).json({
        success: false,
        message: 'Invalid verification token'
      })
    }
  } catch (error) {
    next(error)
  }
}

// Verify mobile
export const verifyMobile = async (req, res, next) => {
  try {
    const { mobile_no, otp } = req.body

    // Find user by mobile number
    const userResult = await pool.query(
      'SELECT id, mobile_no FROM users WHERE mobile_no = $1',
      [mobile_no]
    )

    if (userResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    // In a real implementation, you would verify the OTP with Firebase
    // For now, we'll simulate OTP verification
    if (otp === '123456') { // This should be replaced with actual Firebase OTP verification
      await pool.query(
        'UPDATE users SET is_mobile_verified = true WHERE mobile_no = $1',
        [mobile_no]
      )

      res.json({
        success: true,
        message: 'Mobile number verified successfully'
      })
    } else {
      res.status(400).json({
        success: false,
        message: 'Invalid OTP'
      })
    }
  } catch (error) {
    next(error)
  }
}
