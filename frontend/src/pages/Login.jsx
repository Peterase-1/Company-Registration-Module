import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
  Grid,
  InputAdornment,
  Link
} from '@mui/material'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { loginUser, clearError } from '../store/slices/authSlice'
import toast from 'react-hot-toast'

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)
  const [showPassword, setShowPassword] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    if (loading) {
      console.log('⚠️ Login already in progress, ignoring duplicate submission')
      return
    }

    try {
      console.log('📤 Login attempt with data:', data)
      const result = await dispatch(loginUser(data)).unwrap()
      console.log('✅ Login result:', result)

      if (result.token) {
        localStorage.setItem('token', result.token)
        console.log('🔑 Token stored in localStorage')
      }

      toast.success('Login successful!')
      console.log('🚀 Navigating to dashboard...')

      // Add a small delay to ensure state is updated
      setTimeout(() => {
        navigate('/dashboard')
      }, 100)
    } catch (error) {
      console.error('❌ Login error:', error)
      console.error('❌ Error details:', error)

      // Prevent page restart by handling errors gracefully
      if (error?.response?.status === 401) {
        toast.error('Invalid email or password')
      } else if (error?.response?.status === 500) {
        toast.error('Server error. Please try again.')
      } else if (error?.message?.includes('Network Error')) {
        toast.error('Network error. Please check your connection.')
      } else {
        toast.error(error?.message || 'Login failed')
      }
    }
  }

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'white' }}>
      <Grid container spacing={0} sx={{ minHeight: '100vh' }}>
        {/* Left Side - Business Growth Image */}
        <Grid item xs={12} lg={6} sx={{ display: { xs: 'none', lg: 'flex' } }}>
          <Box
            sx={{
              width: '100%',
              height: '100vh',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              p: 6,
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Business Growth Image */}
            <Box
              sx={{
                width: '100%',
                height: '60%',
                background: 'url("/src/assets/business-growth.png") center/contain no-repeat',
                backgroundSize: '80%',
                mb: 4,
                animation: 'fadeInUp 0.8s ease-out',
                '@keyframes fadeInUp': {
                  '0%': {
                    opacity: 0,
                    transform: 'translateY(30px)'
                  },
                  '100%': {
                    opacity: 1,
                    transform: 'translateY(0)'
                  }
                }
              }}
            />

            {/* Welcome Text */}
            <Box
              sx={{
                textAlign: 'center',
                animation: 'fadeInUp 0.8s ease-out 0.3s both',
                '@keyframes fadeInUp': {
                  '0%': {
                    opacity: 0,
                    transform: 'translateY(30px)'
                  },
                  '100%': {
                    opacity: 1,
                    transform: 'translateY(0)'
                  }
                }
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: '#1976d2',
                  mb: 2,
                  fontFamily: 'Inter, sans-serif'
                }}
              >
                Welcome Back!
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: '1.1rem',
                  color: '#666',
                  fontFamily: 'Inter, sans-serif',
                  maxWidth: '400px',
                  lineHeight: 1.6
                }}
              >
                Sign in to your company account and continue building your business with us.
              </Typography>
            </Box>
          </Box>
        </Grid>

        {/* Right Side - Login Form */}
        <Grid item xs={12} lg={6}>
          <Box
            sx={{
              width: '100%',
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: 4,
              bgcolor: 'white'
            }}
          >
            <Box sx={{ width: '100%', maxWidth: 400 }}>
              {/* Title */}
              <Typography
                variant="h3"
                sx={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: '#1a1a1a',
                  mb: 4,
                  textAlign: 'center',
                  fontFamily: 'Inter, sans-serif'
                }}
              >
                Login as a Company
              </Typography>

              {error && (
                <Alert
                  severity="error"
                  sx={{
                    mb: 3,
                    backgroundColor: '#ffebee',
                    border: '1px solid #f44336',
                    color: '#c62828'
                  }}
                >
                  {error}
                </Alert>
              )}

              <Box
                component="form"
                onSubmit={handleSubmit(onSubmit)}
                sx={{ '& > *': { mb: 3 } }}
              >
                {/* Email Field */}
                <Box>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: '#1a1a1a',
                      mb: 1,
                      fontFamily: 'Inter, sans-serif'
                    }}
                  >
                    Email ID
                  </Typography>
                  <TextField
                    fullWidth
                    id="email"
                    autoComplete="email"
                    autoFocus
                    placeholder="Enter your email"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: '48px',
                        borderRadius: 2,
                        backgroundColor: 'white',
                        '& fieldset': {
                          borderColor: '#e0e0e0'
                        },
                        '&:hover fieldset': {
                          borderColor: '#e0e0e0'
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#1976d2',
                          boxShadow: '0 0 0 2px rgba(25, 118, 210, 0.2)'
                        }
                      }
                    }}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                  />
                </Box>

                {/* OTP Link */}
                <Box sx={{ textAlign: 'left' }}>
                  <Link
                    href="#"
                    sx={{
                      color: '#1976d2',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      fontFamily: 'Inter, sans-serif',
                      '&:hover': {
                        textDecoration: 'underline'
                      }
                    }}
                  >
                    Login with OTP
                  </Link>
                </Box>

                {/* Password Field */}
                <Box>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: '#1a1a1a',
                      mb: 1,
                      fontFamily: 'Inter, sans-serif'
                    }}
                  >
                    Enter your password
                  </Typography>
                  <TextField
                    fullWidth
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    autoComplete="current-password"
                    placeholder="Enter password"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: '48px',
                        borderRadius: 2,
                        backgroundColor: 'white',
                        '& fieldset': {
                          borderColor: '#e0e0e0'
                        },
                        '&:hover fieldset': {
                          borderColor: '#e0e0e0'
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#1976d2',
                          boxShadow: '0 0 0 2px rgba(25, 118, 210, 0.2)'
                        }
                      }
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <Button
                            onClick={handleTogglePasswordVisibility}
                            edge="end"
                            sx={{ minWidth: 'auto', p: 1 }}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </Button>
                        </InputAdornment>
                      )
                    }}
                    {...register('password', {
                      required: 'Password is required',
                      minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters'
                      }
                    })}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                  />
                </Box>

                {/* Forgot Password Link */}
                <Box sx={{ textAlign: 'right' }}>
                  <Link
                    href="#"
                    sx={{
                      color: '#1976d2',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 1,
                      fontFamily: 'Inter, sans-serif',
                      '&:hover': {
                        textDecoration: 'underline'
                      }
                    }}
                  >
                    🔑 Forgot Password ?
                  </Link>
                </Box>

                {/* Login Button */}
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    height: '48px',
                    backgroundColor: '#1976d2',
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: '1rem',
                    fontWeight: 500,
                    fontFamily: 'Inter, sans-serif',
                    '&:hover': {
                      backgroundColor: '#1565c0'
                    },
                    '&:active': {
                      backgroundColor: '#0d47a1'
                    },
                    '&:focus': {
                      boxShadow: '0 0 0 2px rgba(25, 118, 210, 0.2)'
                    }
                  }}
                  disabled={loading}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
                </Button>

                {/* Footer Text */}
                <Box sx={{ textAlign: 'center' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '0.875rem',
                      color: '#666',
                      fontFamily: 'Inter, sans-serif'
                    }}
                  >
                    Don't have an account ?{' '}
                    <Link
                      component="button"
                      onClick={() => navigate('/register')}
                      sx={{
                        color: '#1976d2',
                        textDecoration: 'none',
                        fontWeight: 500,
                        fontFamily: 'Inter, sans-serif',
                        '&:hover': {
                          textDecoration: 'underline'
                        }
                      }}
                    >
                      Sign up
                    </Link>
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  )
}

export default Login