import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only redirect to login if it's not a login attempt
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/login')) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authAPI = {
  // Register user
  register: (userData) => {
    console.log('📤 Sending registration data:', userData)
    return api.post('/auth/register', userData)
  },

  // Login user
  login: (credentials) => api.post('/auth/login', credentials),

  // Verify email
  verifyEmail: (token) => api.get(`/auth/verify-email?token=${token}`),

  // Send OTP to mobile
  sendMobileOTP: (mobileData) => api.post('/auth/send-otp', mobileData),

  // Verify mobile
  verifyMobile: (otpData) => api.post('/auth/verify-mobile', otpData),

  // Get user profile
  getUserProfile: () => api.get('/auth/profile'),

  // Update user profile
  updateUserProfile: (userData) => api.put('/auth/profile', userData),

  // Upload profile picture
  uploadProfilePicture: (formData) => api.post('/auth/profile-picture', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
}

export default api
