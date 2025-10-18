import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authAPI } from '../../api/auth'
import { firebaseAuth } from '../../services/firebaseAuth'

// Async thunks
export const sendMobileOTP = createAsyncThunk(
  'auth/sendMobileOTP',
  async (mobileData, { rejectWithValue }) => {
    try {
      console.log('📱 Sending OTP to mobile:', mobileData.mobile_no)

      // Use Firebase Phone Auth instead of backend API
      const result = await firebaseAuth.phoneAuth.sendOTP(mobileData.mobile_no)

      if (result.success) {
        return result
      } else {
        return rejectWithValue(result.message)
      }
    } catch (error) {
      console.error('❌ OTP sending failed:', error)
      return rejectWithValue(error.message || 'Failed to send OTP')
    }
  }
)

export const verifyFirebaseOTP = createAsyncThunk(
  'auth/verifyFirebaseOTP',
  async (otpData, { rejectWithValue }) => {
    try {
      console.log('🔐 Verifying Firebase OTP:', otpData.otp)

      const result = await firebaseAuth.phoneAuth.verifyOTP(otpData.otp)

      if (result.success) {
        // Call backend API to update verification status
        try {
          const backendResponse = await authAPI.verifyMobile({
            mobile_no: otpData.phoneNumber || '+251703701996',
            otp: otpData.otp
          })

          if (backendResponse.data.success) {
            console.log('✅ Backend verification status updated')
            return { ...result, backendUpdated: true }
          }
        } catch (backendError) {
          console.error('❌ Backend verification update failed:', backendError)
          // Still return success for frontend, but log the backend error
          return { ...result, backendUpdated: false, backendError: backendError.message }
        }

        return result
      } else {
        return rejectWithValue(result.message)
      }
    } catch (error) {
      console.error('❌ Firebase OTP verification failed:', error)
      return rejectWithValue(error.message || 'Failed to verify OTP')
    }
  }
)

export const verifyEmail = createAsyncThunk(
  'auth/verifyEmail',
  async (token, { rejectWithValue }) => {
    try {
      console.log('📧 Verifying email with token:', token)

      const response = await authAPI.verifyEmail(token)

      if (response.data.success) {
        console.log('✅ Email verification successful')
        return response.data
      } else {
        return rejectWithValue(response.data.message || 'Email verification failed')
      }
    } catch (error) {
      console.error('❌ Email verification failed:', error)
      return rejectWithValue(error.response?.data?.message || 'Email verification failed')
    }
  }
)

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (userData, { rejectWithValue }) => {
    try {
      console.log('📤 Sending registration data:', userData)

      // 1. Create user in backend database first
      const response = await authAPI.register(userData)
      console.log('✅ Backend user created successfully')

      // 2. Try Firebase authentication (optional, don't block registration if it fails)
      let firebaseUser = null
      try {
        // First try to sign in to see if user already exists
        try {
          firebaseUser = await firebaseAuth.signIn(userData.email, userData.password)
          console.log('✅ Signed in to existing Firebase user:', firebaseUser.uid)
        } catch (signInError) {
          // If sign in fails, try to create new user
          console.log('📝 No existing Firebase user, creating new one...')
          firebaseUser = await firebaseAuth.createUser(userData.email, userData.password)
          console.log('✅ Firebase user created:', firebaseUser.uid)
        }

        // 3. Send email verification if Firebase user exists
        if (firebaseUser) {
          try {
            await firebaseAuth.sendEmailVerification(firebaseUser)
            console.log('✅ Email verification sent')
          } catch (emailError) {
            console.log('⚠️ Email verification failed, continuing with registration')
          }
        }
      } catch (firebaseError) {
        console.log('⚠️ Firebase authentication failed:', firebaseError.code)
        console.log('📝 Registration successful without Firebase authentication')
        // Don't throw error, continue without Firebase
      }

      return {
        ...response.data,
        firebaseUser: firebaseUser ? {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          emailVerified: firebaseUser.emailVerified
        } : null
      }
    } catch (error) {
      console.error('❌ Registration error:', error)
      // Only reject if it's a backend error, not Firebase error
      if (error.response?.data?.message) {
        return rejectWithValue(error.response.data.message)
      }
      return rejectWithValue(error.message || 'Registration failed')
    }
  }
)

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      console.log('📤 Attempting login:', credentials.email)

      // 1. Try to get user data from your backend first
      const response = await authAPI.login(credentials)
      console.log('✅ Backend login successful')
      console.log('📋 Login response structure:', {
        hasData: !!response.data,
        hasUser: !!response.data?.user,
        hasToken: !!response.data?.token,
        responseKeys: Object.keys(response.data || {}),
        fullResponse: response.data
      })

      // 2. Try to sign in with Firebase (optional - for enhanced features)
      try {
        const firebaseUser = await firebaseAuth.signIn(credentials.email, credentials.password)
        console.log('✅ Firebase sign in successful:', firebaseUser.uid)

        return {
          ...response.data,
          firebaseUser: {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            emailVerified: firebaseUser.emailVerified
          }
        }
      } catch (firebaseError) {
        console.warn('⚠️ Firebase login failed, but backend login successful:', firebaseError.message)
        // Continue with backend-only login
        return {
          ...response.data,
          firebaseUser: null
        }
      }
    } catch (error) {
      console.error('❌ Login error:', error)
      return rejectWithValue(error.message || 'Login failed')
    }
  }
)


export const verifyMobile = createAsyncThunk(
  'auth/verifyMobile',
  async (otpData, { rejectWithValue }) => {
    try {
      const response = await authAPI.verifyMobile(otpData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Mobile verification failed')
    }
  }
)

// Get user profile
export const getUserProfile = createAsyncThunk(
  'auth/getUserProfile',
  async (_, { rejectWithValue }) => {
    try {
      console.log('👤 Fetching user profile...')
      const response = await authAPI.getUserProfile()
      console.log('✅ User profile fetched:', response.data)
      return response.data
    } catch (error) {
      console.error('❌ Failed to fetch user profile:', error)
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch user profile')
    }
  }
)

// Update user profile
export const updateUserProfile = createAsyncThunk(
  'auth/updateUserProfile',
  async (userData, { rejectWithValue }) => {
    try {
      console.log('👤 Updating user profile...', userData)
      const response = await authAPI.updateUserProfile(userData)
      console.log('✅ User profile updated:', response.data)
      return response.data
    } catch (error) {
      console.error('❌ Failed to update user profile:', error)
      return rejectWithValue(error.response?.data?.message || 'Failed to update user profile')
    }
  }
)

// Upload profile picture
export const uploadProfilePicture = createAsyncThunk(
  'auth/uploadProfilePicture',
  async (file, { rejectWithValue }) => {
    try {
      console.log('📸 Uploading profile picture...', file.name)

      const formData = new FormData()
      formData.append('profilePicture', file)

      const response = await authAPI.uploadProfilePicture(formData)
      console.log('✅ Profile picture uploaded:', response.data)
      return response.data
    } catch (error) {
      console.error('❌ Failed to upload profile picture:', error)
      return rejectWithValue(error.response?.data?.message || 'Failed to upload profile picture')
    }
  }
)

export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      // Sign out from Firebase
      await firebaseAuth.signOut()
      console.log('✅ Firebase sign out successful')

      // Clear local storage
      localStorage.removeItem('token')

      return { success: true }
    } catch (error) {
      console.error('❌ Logout error:', error)
      return rejectWithValue(error.message || 'Logout failed')
    }
  }
)

// Initialize auth state from localStorage
export const initializeAuth = createAsyncThunk(
  'auth/initializeAuth',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        return { user: null, token: null, isAuthenticated: false }
      }

      // Validate token by making a request to get user profile
      // For now, we'll just return the token - in a real app you'd validate it
      console.log('🔑 Token found in localStorage:', token.substring(0, 20) + '...')
      return { token, isAuthenticated: true }
    } catch (error) {
      console.error('❌ Auth initialization error:', error)
      localStorage.removeItem('token')
      return rejectWithValue('Invalid token')
    }
  }
)

const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      localStorage.removeItem('token')
    },
    clearError: (state) => {
      state.error = null
    },
    setUser: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = true
    },
  },
  extraReducers: (builder) => {
    builder
      // Send Mobile OTP
      .addCase(sendMobileOTP.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(sendMobileOTP.fulfilled, (state, action) => {
        state.loading = false
        console.log('✅ OTP sent successfully:', action.payload.message)
      })
      .addCase(sendMobileOTP.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        console.error('❌ OTP sending failed:', action.payload)
      })
      // Verify Firebase OTP
      .addCase(verifyFirebaseOTP.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(verifyFirebaseOTP.fulfilled, (state, action) => {
        state.loading = false
        console.log('✅ Firebase OTP verified successfully:', action.payload.message)
      })
      .addCase(verifyFirebaseOTP.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        console.error('❌ Firebase OTP verification failed:', action.payload)
      })
      // Email Verification
      .addCase(verifyEmail.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(verifyEmail.fulfilled, (state, action) => {
        state.loading = false
        console.log('✅ Email verification successful:', action.payload.message)
        // Update user email verification status
        if (state.user) {
          state.user.is_mail_verified = true
        }
      })
      .addCase(verifyEmail.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        console.error('❌ Email verification failed:', action.payload)
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.data?.user || action.payload.user
        state.token = action.payload.data?.token || action.payload.token
        state.isAuthenticated = true
        const token = action.payload.data?.token || action.payload.token
        if (token) {
          localStorage.setItem('token', token)
          console.log('💾 Token stored in localStorage:', token.substring(0, 20) + '...')
        }
        console.log('🔧 Login fulfilled - State updated:', {
          user: !!state.user,
          token: !!state.token,
          isAuthenticated: state.isAuthenticated
        })
        console.log('👤 User verification status:', {
          email: state.user?.is_mail_verified,
          mobile: state.user?.is_mo_verified
        })
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Verify Mobile
      .addCase(verifyMobile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(verifyMobile.fulfilled, (state, action) => {
        state.loading = false
        if (state.user) {
          state.user.is_mobile_verified = true
        }
      })
      .addCase(verifyMobile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Logout
      .addCase(logoutUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false
        state.user = null
        state.token = null
        state.isAuthenticated = false
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Initialize Auth
      .addCase(initializeAuth.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.isAuthenticated = action.payload.isAuthenticated
        if (!action.payload.isAuthenticated) {
          state.user = null
        }
      })
      .addCase(initializeAuth.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.user = null
        state.token = null
        state.isAuthenticated = false
        localStorage.removeItem('token')
      })
      // Get User Profile
      .addCase(getUserProfile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getUserProfile.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.data.user
        console.log('✅ User profile loaded:', action.payload.data.user)
      })
      .addCase(getUserProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        console.error('❌ Failed to load user profile:', action.payload)
      })
      // Update User Profile
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading = false
        state.user = { ...state.user, ...action.payload.data.user }
        console.log('✅ User profile updated:', action.payload.data.user)
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        console.error('❌ Failed to update user profile:', action.payload)
      })
      // Upload Profile Picture
      .addCase(uploadProfilePicture.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(uploadProfilePicture.fulfilled, (state, action) => {
        state.loading = false
        state.user = { ...state.user, profile_picture_url: action.payload.data.user.profile_picture_url }
        console.log('✅ Profile picture uploaded:', action.payload.data.user.profile_picture_url)
      })
      .addCase(uploadProfilePicture.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        console.error('❌ Failed to upload profile picture:', action.payload)
      })
  },
})

export const { logout, clearError, setUser } = authSlice.actions
export default authSlice.reducer
