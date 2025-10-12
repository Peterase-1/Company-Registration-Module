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
    if (error.response?.status === 401) {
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

  // Verify mobile
  verifyMobile: (otpData) => api.post('/auth/verify-mobile', otpData),
}

export default api
