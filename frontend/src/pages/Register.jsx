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
  Link,
  Checkbox,
  FormControlLabel,
  Chip
} from '@mui/material'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { registerUser, clearError } from '../store/slices/authSlice'
import toast from 'react-hot-toast'
import VerificationModal from '../components/VerificationModal'
import PhoneVerificationModal from '../components/PhoneVerificationModal'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'

const Register = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [verificationModalOpen, setVerificationModalOpen] = useState(false)
  const [phoneVerificationModalOpen, setPhoneVerificationModalOpen] = useState(false)
  const [userData, setUserData] = useState(null)
  const [mobileError, setMobileError] = useState('')

  const { register, handleSubmit, watch, setValue, clearErrors, formState: { errors } } = useForm({
    defaultValues: {
      gender: 'm'
    }
  })

  const password = watch('password')

  const onSubmit = async (data) => {
    try {
      console.log('📝 Form data received:', data)

      // Manual validation for mobile number
      if (!data.mobile_no || data.mobile_no.length < 10) {
        setMobileError('Mobile number is required')
        return
      }

      setMobileError('')

      const { confirmPassword, ...userData } = data
      const registrationData = {
        ...userData,
        signup_type: 'e'
      }

      console.log('📤 Sending registration data:', registrationData)
      const result = await dispatch(registerUser(registrationData)).unwrap()

      if (result.token) {
        localStorage.setItem('token', result.token)
      }

      setUserData(userData) // Use the form data that was submitted
      console.log('📱 Stored userData for verification:', userData)
      setVerificationModalOpen(true)
      toast.success('Registration successful! Please verify your email.')
    } catch (error) {
      console.error('❌ Registration error:', error)

      // Show more specific error messages
      let errorMessage = 'Registration failed'

      if (error.includes('already exists') || error.includes('email') && error.includes('use')) {
        errorMessage = 'An account with this email already exists. Please try logging in instead.'
      } else if (error.includes('mobile') || error.includes('phone')) {
        errorMessage = 'A mobile number is already registered with this account.'
      } else if (error.includes('password')) {
        errorMessage = 'Password requirements not met. Please check your password.'
      } else if (error.includes('network') || error.includes('connection')) {
        errorMessage = 'Network error. Please check your connection and try again.'
      } else if (error) {
        errorMessage = error
      }

      toast.error(errorMessage)
    }
  }

  const handleEmailVerificationSuccess = async (otp) => {
    console.log('✅ Email verification OTP received:', otp)

    // Mock email verification for development
    if (otp === '123456') {
      console.log('✅ Mock email verification successful')
      toast.success('Email verified successfully!')
      setVerificationModalOpen(false)

      // Open phone verification modal
      console.log('📱 Opening phone verification modal...')
      console.log('📱 User data for phone verification:', userData)
      setPhoneVerificationModalOpen(true)
    } else {
      toast.error('Invalid OTP. Please use 123456 for testing.')
    }
  }

  const handlePhoneVerificationSuccess = (result) => {
    console.log('✅ Phone verification successful:', result)
    console.log('📞 handlePhoneVerificationSuccess called with result:', result)
    toast.success('Mobile number verified successfully!')
    setPhoneVerificationModalOpen(false)

    // Navigate to dashboard immediately
    console.log('🚀 Navigating to dashboard...')
    navigate('/dashboard')
  }

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  const handleToggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword)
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
                Join Us Today!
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
                Create your company account and start your journey towards business success with our platform.
              </Typography>
            </Box>
          </Box>
        </Grid>

        {/* Right Side - Registration Form */}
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
                  mb: 3,
                  textAlign: 'center',
                  fontFamily: 'Inter, sans-serif'
                }}
              >
                Register as a Company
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
                sx={{ '& > *': { mb: 2 } }}
              >
                {/* Full Name Field */}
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
                    Full Name
                  </Typography>
                  <TextField
                    fullWidth
                    id="fullName"
                    placeholder="Enter Your Full Name"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: '40px',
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
                    {...register('full_name', {
                      required: 'Full name is required',
                      minLength: {
                        value: 2,
                        message: 'Full name must be at least 2 characters'
                      }
                    })}
                    error={!!errors.fullName}
                    helperText={errors.fullName?.message}
                  />
                </Box>

                {/* Mobile Number Field */}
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
                    Mobile No
                  </Typography>
                  <PhoneInput
                    country={'in'}
                    value={watch('mobile_no') || ''}
                    onChange={(value) => {
                      setValue('mobile_no', value)
                      // Clear mobile error when user types
                      if (mobileError) {
                        setMobileError('')
                      }
                    }}
                    inputStyle={{
                      width: '100%',
                      height: '40px',
                      borderRadius: '8px',
                      border: '1px solid #e0e0e0',
                      fontSize: '16px',
                      fontFamily: 'Inter, sans-serif'
                    }}
                    buttonStyle={{
                      borderRadius: '8px 0 0 8px',
                      border: '1px solid #e0e0e0',
                      borderRight: 'none'
                    }}
                    containerStyle={{
                      width: '100%'
                    }}
                  />
                  {(errors.mobile_no || mobileError) && (
                    <Typography
                      variant="caption"
                      sx={{
                        color: '#f44336',
                        fontSize: '0.75rem',
                        mt: 0.5,
                        display: 'block'
                      }}
                    >
                      {errors.mobile_no?.message || mobileError}
                    </Typography>
                  )}
                </Box>

                {/* Organization Email Field */}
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
                    Organization Email
                  </Typography>
                  <TextField
                    fullWidth
                    id="email"
                    type="email"
                    autoComplete="username"
                    placeholder="Official Email"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        height: '40px',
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

                {/* Gender Selection */}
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
                    Gender
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {[
                      { display: 'Male', value: 'm' },
                      { display: 'Female', value: 'f' },
                      { display: 'Other', value: 'o' }
                    ].map(({ display, value }) => (
                      <Chip
                        key={value}
                        label={display}
                        onClick={() => setValue('gender', value)}
                        variant={watch('gender') === value ? 'filled' : 'outlined'}
                        sx={{
                          borderRadius: 2,
                          fontFamily: 'Inter, sans-serif',
                          '&.MuiChip-filled': {
                            backgroundColor: '#1976d2',
                            color: 'white'
                          },
                          '&.MuiChip-outlined': {
                            borderColor: '#e0e0e0',
                            color: '#1a1a1a'
                          }
                        }}
                      />
                    ))}
                  </Box>
                </Box>

                {/* Password Fields - Horizontal Layout */}
                <Box sx={{ display: 'flex', gap: 2 }}>
                  {/* Password Field */}
                  <Box sx={{ flex: 1 }}>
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
                      Password
                    </Typography>
                    <TextField
                      fullWidth
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      autoComplete="new-password"
                      placeholder="Enter password"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          height: '40px',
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

                  {/* Confirm Password Field */}
                  <Box sx={{ flex: 1 }}>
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
                      Confirm Password
                    </Typography>
                    <TextField
                      fullWidth
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      autoComplete="new-password"
                      placeholder="Confirm password"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          height: '40px',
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
                              onClick={handleToggleConfirmPasswordVisibility}
                              edge="end"
                              sx={{ minWidth: 'auto', p: 1 }}
                            >
                              {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                            </Button>
                          </InputAdornment>
                        )
                      }}
                      {...register('confirmPassword', {
                        required: 'Please confirm your password',
                        validate: value => value === password || 'Passwords do not match'
                      })}
                      error={!!errors.confirmPassword}
                      helperText={errors.confirmPassword?.message}
                    />
                  </Box>
                </Box>

                {/* Terms and Conditions */}
                <Box>
                  <FormControlLabel
                    control={
                      <Checkbox
                        {...register('termsAccepted', {
                          required: 'You must accept the terms and conditions'
                        })}
                        sx={{
                          color: '#1976d2',
                          '&.Mui-checked': {
                            color: '#1976d2'
                          }
                        }}
                      />
                    }
                    label={
                      <Typography
                        variant="body2"
                        sx={{
                          fontSize: '0.75rem',
                          color: '#666',
                          fontFamily: 'Inter, sans-serif',
                          lineHeight: 1.4
                        }}
                      >
                        All your information is collected, stored and processed as per our data processing guidelines, by signing on hereto, you agree to our{' '}
                        <Link
                          href="#"
                          sx={{
                            color: '#1976d2',
                            textDecoration: 'none',
                            fontWeight: 500,
                            '&:hover': {
                              textDecoration: 'underline'
                            }
                          }}
                        >
                          Privacy Policy
                        </Link>
                        {' '}and{' '}
                        <Link
                          href="#"
                          sx={{
                            color: '#1976d2',
                            textDecoration: 'none',
                            fontWeight: 500,
                            '&:hover': {
                              textDecoration: 'underline'
                            }
                          }}
                        >
                          Terms of Use
                        </Link>
                        .
                      </Typography>
                    }
                    sx={{ alignItems: 'flex-start' }}
                  />
                  {errors.termsAccepted && (
                    <Typography
                      variant="caption"
                      sx={{
                        color: '#f44336',
                        fontSize: '0.75rem',
                        mt: 0.5,
                        display: 'block'
                      }}
                    >
                      {errors.termsAccepted.message}
                    </Typography>
                  )}
                </Box>

                {/* Register Button */}
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    height: '40px',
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
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Register'}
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
                    Already have an account ?{' '}
                    <Link
                      component="button"
                      onClick={() => navigate('/login')}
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
                      Login
                    </Link>
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>

      {/* Email Verification Modal */}
      <VerificationModal
        open={verificationModalOpen}
        onClose={() => setVerificationModalOpen(false)}
        onVerify={handleEmailVerificationSuccess}
        userEmail={userData?.email}
        userMobile={userData?.mobile_no}
        loading={loading}
      />

      {/* Phone Verification Modal */}
      <PhoneVerificationModal
        open={phoneVerificationModalOpen}
        onClose={() => setPhoneVerificationModalOpen(false)}
        onSuccess={handlePhoneVerificationSuccess}
        phoneNumber={userData?.mobile_no || 'Mock Phone Number'}
      />
    </Box>
  )
}

export default Register