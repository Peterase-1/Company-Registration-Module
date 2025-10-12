import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
  Container,
  Paper,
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
import { Business, Lock, Email, Visibility, VisibilityOff } from '@mui/icons-material'
import { loginUser, clearError } from '../store/slices/authSlice'
import { toast } from 'react-toastify'

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)
  const [showPassword, setShowPassword] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    try {
      const result = await dispatch(loginUser(data)).unwrap()

      if (result.token) {
        localStorage.setItem('token', result.token)
      }

      toast.success('Login successful!')
      navigate('/dashboard')
    } catch (error) {
      console.error('❌ Login error:', error)
      toast.error(error || 'Login failed')
    }
  }

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: '#f8f9fa' }}>
      <Grid container spacing={0} sx={{ minHeight: '100vh' }}>
        {/* Left Side - Gradient Background */}
        <Grid item xs={12} lg={6} sx={{ display: { xs: 'none', lg: 'flex' } }}>
          <Box
            sx={{
              width: '100%',
              height: '100vh',
              background: 'linear-gradient(180deg, #8e24aa 0%, #7b1fa2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              p: 6
            }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: '4rem',
                fontWeight: 300,
                opacity: 0.8,
                textAlign: 'center'
              }}
            >
              IMG Placeholder
            </Typography>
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
              p: 4
            }}
          >
            <Box sx={{ width: '100%', maxWidth: 400 }}>
              {/* Logo Section */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'center', mb: 6 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    background: '#1976d2',
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Business sx={{ width: 24, height: 24, color: 'white' }} />
                </Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: '#1a1a1a'
                  }}
                >
                  Jobpilot
                </Typography>
              </Box>

              {/* Title */}
              <Typography
                variant="h3"
                sx={{
                  fontSize: '1.875rem',
                  fontWeight: 700,
                  color: '#1a1a1a',
                  mb: 2,
                  textAlign: 'center'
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
                      mb: 1
                    }}
                  >
                    Email ID
                  </Typography>
                  <TextField
                    fullWidth
                    id="email"
                    autoComplete="email"
                    autoFocus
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
                <Box sx={{ textAlign: 'right' }}>
                  <Link
                    href="#"
                    sx={{
                      color: '#1976d2',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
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
                      mb: 1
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
                      color: '#666'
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