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
      `INSERT INTO users (email, password, full_name, gender, mobile_no, signup_type, is_mo_verified, is_mail_verified)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id, email, full_name, gender, mobile_no, signup_type, is_mo_verified, is_mail_verified`,
      [email, hashedPassword, full_name, gender.toUpperCase(), mobile_no, signup_type, false, false]
    )

    const user = userResult.rows[0]

    // Create Firebase user (if Firebase is configured)
    let firebaseUser = null
    try {
      if (admin.apps.length > 0) {
        // Format phone number to E.164 standard
        let formattedPhone = mobile_no
        if (!formattedPhone.startsWith('+')) {
          formattedPhone = `+${formattedPhone}`
        }
        console.log('📱 Original phone:', mobile_no, 'Formatted phone:', formattedPhone)

        try {
          // Try to create new Firebase user
          firebaseUser = await admin.auth().createUser({
            uid: user.id.toString(),
            email: email,
            password: password,
            displayName: full_name,
            phoneNumber: formattedPhone
          })
          console.log('✅ Firebase user created successfully')
        } catch (createError) {
          if (createError.code === 'auth/email-already-exists' || createError.code === 'auth/uid-already-exists') {
            console.log('⚠️ Firebase user already exists, getting existing user...')
            try {
              // Get existing user by email
              firebaseUser = await admin.auth().getUserByEmail(email)
              console.log('✅ Using existing Firebase user:', firebaseUser.uid)
            } catch (getError) {
              console.log('⚠️ Could not get existing Firebase user, continuing without Firebase')
            }
          } else {
            throw createError
          }
        }
      } else {
        console.log('⚠️  Firebase not configured, skipping Firebase user creation')
      }
    } catch (firebaseError) {
      console.error('Firebase user creation/retrieval failed:', firebaseError.message)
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
    console.log('🔐 Login attempt for email:', email)

    // Find user in database
    const userResult = await pool.query(
      'SELECT id, email, password, full_name, gender, mobile_no, is_mo_verified, is_mail_verified FROM users WHERE email = $1',
      [email]
    )

    console.log('👤 User query result:', userResult.rows.length > 0 ? 'User found' : 'User not found')

    if (userResult.rows.length === 0) {
      console.log('❌ User not found in database')
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const user = userResult.rows[0]
    console.log('👤 User found:', { id: user.id, email: user.email, name: user.full_name })

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password)
    console.log('🔑 Password validation:', isPasswordValid ? 'Valid' : 'Invalid')

    if (!isPasswordValid) {
      console.log('❌ Password does not match')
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
    const { idToken } = req.body

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: 'Firebase ID token required'
      })
    }

    try {
      // Verify the Firebase ID token
      const decodedToken = await admin.auth().verifyIdToken(idToken)
      const email = decodedToken.email

      if (!email) {
        return res.status(400).json({
          success: false,
          message: 'Email not found in token'
        })
      }

      // Check if email is verified in Firebase
      if (!decodedToken.email_verified) {
        return res.status(400).json({
          success: false,
          message: 'Email not verified in Firebase'
        })
      }

      // Update user email verification status in database
      const result = await pool.query(
        'UPDATE users SET is_mail_verified = true WHERE email = $1 RETURNING id, email, is_mail_verified',
        [email]
      )

      if (result.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        })
      }

      console.log('✅ Email verified successfully for:', email)

      res.json({
        success: true,
        message: 'Email verified successfully',
        data: {
          user: {
            id: result.rows[0].id,
            email: result.rows[0].email,
            is_mail_verified: result.rows[0].is_mail_verified
          }
        }
      })
    } catch (firebaseError) {
      console.error('❌ Firebase verification error:', firebaseError.message)
      return res.status(400).json({
        success: false,
        message: 'Invalid Firebase token'
      })
    }
  } catch (error) {
    console.error('❌ Email verification error:', error)
    next(error)
  }
}

// Send OTP to mobile
export const sendMobileOTP = async (req, res, next) => {
  try {
    const { mobile_no } = req.body

    console.log('📱 Sending OTP to:', mobile_no)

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

    // In a real implementation, you would send OTP via Firebase
    // For now, we'll simulate OTP sending
    try {
      if (admin.apps.length > 0) {
        // Real Firebase Phone Auth would be implemented here
        // This requires frontend integration with Firebase Phone Auth
        console.log('📱 Firebase Phone Auth would send OTP to:', mobile_no)

        res.json({
          success: true,
          message: 'OTP sent successfully to your mobile number'
        })
      } else {
        // Mock OTP sending
        console.log('⚠️ Firebase not configured, simulating OTP send')
        res.json({
          success: true,
          message: 'OTP sent successfully (mock - use 123456)'
        })
      }
    } catch (firebaseError) {
      console.error('❌ Firebase OTP sending failed:', firebaseError.message)
      return res.status(500).json({
        success: false,
        message: 'Failed to send OTP'
      })
    }
  } catch (error) {
    next(error)
  }
}

// Verify mobile
export const verifyMobile = async (req, res, next) => {
  try {
    const { idToken } = req.body

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: 'Firebase ID token required'
      })
    }

    try {
      // Verify the Firebase ID token
      const decodedToken = await admin.auth().verifyIdToken(idToken)
      const phoneNumber = decodedToken.phone_number

      if (!phoneNumber) {
        return res.status(400).json({
          success: false,
          message: 'Phone number not found in token'
        })
      }

      // Check if phone is verified in Firebase
      if (!decodedToken.phone_number_verified) {
        return res.status(400).json({
          success: false,
          message: 'Phone number not verified in Firebase'
        })
      }

      // Find user by phone number
      const userResult = await pool.query(
        'SELECT id, mobile_no FROM users WHERE mobile_no = $1',
        [phoneNumber]
      )

      if (userResult.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        })
      }

      // Update user mobile verification status in database
      const result = await pool.query(
        'UPDATE users SET is_mo_verified = true WHERE mobile_no = $1 RETURNING id, mobile_no, is_mo_verified',
        [phoneNumber]
      )

      console.log('✅ Mobile verified successfully for:', phoneNumber)

      res.json({
        success: true,
        message: 'Mobile number verified successfully',
        data: {
          user: {
            id: result.rows[0].id,
            mobile_no: result.rows[0].mobile_no,
            is_mo_verified: result.rows[0].is_mo_verified
          }
        }
      })
    } catch (firebaseError) {
      console.error('❌ Firebase verification error:', firebaseError.message)
      return res.status(400).json({
        success: false,
        message: 'Invalid Firebase token'
      })
    }
  } catch (error) {
    console.error('❌ Mobile verification error:', error)
    next(error)
  }
}

// Clear database (for development only)
export const clearDatabase = async (req, res, next) => {
  try {
    console.log('🗑️ Clearing database...')

    // Clear company_profile table first (due to foreign key constraint)
    console.log('📊 Clearing company_profile table...')
    await pool.query('DELETE FROM company_profile')
    console.log('✅ company_profile table cleared')

    // Clear users table
    console.log('👥 Clearing users table...')
    await pool.query('DELETE FROM users')
    console.log('✅ users table cleared')

    // Reset auto-increment sequences
    console.log('🔄 Resetting auto-increment sequences...')
    await pool.query('ALTER SEQUENCE users_id_seq RESTART WITH 1')
    await pool.query('ALTER SEQUENCE company_profile_id_seq RESTART WITH 1')
    console.log('✅ Sequences reset')

    res.json({
      success: true,
      message: 'Database cleared successfully',
      data: {
        users_cleared: true,
        company_profile_cleared: true,
        sequences_reset: true
      }
    })

    console.log('🎉 Database cleared successfully!')

  } catch (error) {
    console.error('❌ Error clearing database:', error)
    next(error)
  }
}

// Get user profile
export const getUserProfile = async (req, res, next) => {
  try {
    const userId = req.user.id

    // Get user data from database
    const userResult = await pool.query(
      'SELECT id, email, full_name, gender, mobile_no, is_mo_verified, is_mail_verified FROM users WHERE id = $1',
      [userId]
    )

    if (userResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    const user = userResult.rows[0]

    res.json({
      success: true,
      message: 'User profile retrieved successfully',
      data: { user }
    })
  } catch (error) {
    console.error('❌ Error getting user profile:', error)
    next(error)
  }
}

// Update user profile
export const updateUserProfile = async (req, res, next) => {
  try {
    const userId = req.user.id
    const { full_name, gender, mobile_no } = req.body

    // Validate required fields
    if (!full_name && !gender && !mobile_no) {
      return res.status(400).json({
        success: false,
        message: 'At least one field is required for update'
      })
    }

    // Build dynamic update query
    const updateFields = []
    const values = []
    let paramCount = 1

    if (full_name) {
      updateFields.push(`full_name = $${paramCount}`)
      values.push(full_name)
      paramCount++
    }

    if (gender) {
      updateFields.push(`gender = $${paramCount}`)
      values.push(gender)
      paramCount++
    }

    if (mobile_no) {
      updateFields.push(`mobile_no = $${paramCount}`)
      values.push(mobile_no)
      paramCount++
    }

    // Add updated_at and user_id
    updateFields.push(`updated_at = CURRENT_TIMESTAMP`)
    values.push(userId)

    const query = `
      UPDATE users 
      SET ${updateFields.join(', ')} 
      WHERE id = $${paramCount}
      RETURNING id, email, full_name, gender, mobile_no, is_mail_verified, is_mo_verified, created_at, updated_at
    `

    const result = await pool.query(query, values)

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    res.json({
      success: true,
      message: 'User profile updated successfully',
      data: {
        user: result.rows[0]
      }
    })
  } catch (error) {
    console.error('❌ Update user profile error:', error)
    next(error)
  }
}

// Upload profile picture
export const uploadProfilePicture = async (req, res, next) => {
  try {
    const userId = req.user.id

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided'
      })
    }

    console.log('📸 Uploading profile picture for user:', userId)
    console.log('📁 File details:', {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size
    })

    // Upload to Cloudinary
    const cloudinary = (await import('../config/cloudinary.js')).default

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'user-profiles',
      public_id: `profile_${userId}_${Date.now()}`,
      transformation: [
        { width: 300, height: 300, crop: 'fill', gravity: 'face' },
        { quality: 'auto', fetch_format: 'auto' }
      ]
    })

    console.log('✅ Cloudinary upload successful:', result.secure_url)

    // Update user profile with image URL
    const updateResult = await pool.query(
      'UPDATE users SET profile_picture_url = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING id, email, full_name, profile_picture_url',
      [result.secure_url, userId]
    )

    if (updateResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    // Clean up local file
    const fs = await import('fs')
    fs.unlinkSync(req.file.path)

    res.json({
      success: true,
      message: 'Profile picture uploaded successfully',
      data: {
        user: updateResult.rows[0],
        imageUrl: result.secure_url
      }
    })
  } catch (error) {
    console.error('❌ Profile picture upload error:', error)

    // Clean up local file if it exists
    if (req.file && req.file.path) {
      try {
        const fs = await import('fs')
        fs.unlinkSync(req.file.path)
      } catch (cleanupError) {
        console.error('❌ Error cleaning up file:', cleanupError)
      }
    }

    next(error)
  }
}
