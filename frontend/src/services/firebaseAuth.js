import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth'
import { app } from '../config/firebase'
import { firebasePhoneAuth } from './firebasePhoneAuth'

const auth = getAuth(app)

export const firebaseAuth = {
  // Create user with email and password
  createUser: async (email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      return userCredential.user
    } catch (error) {
      console.error('Firebase createUser error:', error)
      throw error
    }
  },

  // Sign in with email and password
  signIn: async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      return userCredential.user
    } catch (error) {
      console.error('Firebase signIn error:', error)
      throw error
    }
  },

  // Send email verification
  sendEmailVerification: async (user) => {
    try {
      await sendEmailVerification(user)
      console.log('Email verification sent')
    } catch (error) {
      console.error('Firebase sendEmailVerification error:', error)
      throw error
    }
  },

  // Send password reset email
  resetPassword: async (email) => {
    try {
      await sendPasswordResetEmail(auth, email)
      console.log('Password reset email sent')
    } catch (error) {
      console.error('Firebase resetPassword error:', error)
      throw error
    }
  },

  // Update user profile
  updateUserProfile: async (user, profileData) => {
    try {
      await updateProfile(user, profileData)
      console.log('User profile updated')
    } catch (error) {
      console.error('Firebase updateProfile error:', error)
      throw error
    }
  },

  // Sign out
  signOut: async () => {
    try {
      await signOut(auth)
      console.log('User signed out')
    } catch (error) {
      console.error('Firebase signOut error:', error)
      throw error
    }
  },

  // Listen to auth state changes
  onAuthStateChanged: (callback) => {
    return onAuthStateChanged(auth, callback)
  },

  // Get current user
  getCurrentUser: () => {
    return auth.currentUser
  },

  // Get auth instance
  getAuth: () => {
    return auth
  },

  // Phone Authentication methods
  phoneAuth: {
    // Initialize reCAPTCHA
    initRecaptcha: (containerId) => {
      return firebasePhoneAuth.initRecaptcha(containerId)
    },

    // Send OTP to phone number
    sendOTP: async (phoneNumber) => {
      return await firebasePhoneAuth.sendOTP(phoneNumber)
    },

    // Verify OTP code
    verifyOTP: async (otpCode) => {
      return await firebasePhoneAuth.verifyOTP(otpCode)
    },

    // Clear reCAPTCHA
    clearRecaptcha: () => {
      firebasePhoneAuth.clearRecaptcha()
    },

    // Reset phone auth
    reset: () => {
      firebasePhoneAuth.reset()
    }
  }
}

export default firebaseAuth
