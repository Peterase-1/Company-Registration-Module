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
  Link,
  Checkbox,
  FormControlLabel,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material'
import { Business, Lock, Email, Visibility, VisibilityOff, Phone } from '@mui/icons-material'
import { registerUser, clearError } from '../store/slices/authSlice'
import { toast } from 'react-toastify'
import VerificationModal from '../components/VerificationModal'
import PhoneVerificationModal from '../components/PhoneVerificationModal'

const Register = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)
  const [showPassword, setShowPassword] = useState(false)
  const [verificationModalOpen, setVerificationModalOpen] = useState(false)
  const [phoneVerificationModalOpen, setPhoneVerificationModalOpen] = useState(false)
  const [userData, setUserData] = useState(null)

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      gender: 'm' // Default to male to prevent undefined
    }
  })

  const onSubmit = async (data) => {
    try {
      console.log('📝 Form data received:', data)
      const { confirmPassword, ...userData } = data
      const registrationData = {
        ...userData,
        signup_type: 'e'
      }
      console.log('📤 Registration data to send:', registrationData)

      const result = await dispatch(registerUser(registrationData)).unwrap()

      if (result.message?.includes('already exists')) {
        toast.warning('User already exists. Please try logging in.')
        navigate('/login')
      } else {
        // Set user data before opening modal
        setUserData({
          email: data.email,
          mobile: data.mobile_no
        })

        setPhoneVerificationModalOpen(true)
        toast.success('Registration successful! Please verify your mobile number.')
      }
    } catch (error) {
      console.error('❌ Registration error:', error)
      toast.error(error || 'Registration failed')
    }
  }

  const handleVerifyOTP = async (otp) => {
    try {
      const developmentOTP = '123456'

      if (otp === developmentOTP || otp === '123456') {
        toast.success('Mobile number verified successfully!')
        setVerificationModalOpen(false)
        navigate('/dashboard')
      } else {
        toast.error('Invalid OTP. Please try again.')
      }
    } catch (error) {
      console.error('❌ OTP verification error:', error)
      toast.error('OTP verification failed')
    }
  }

  const handlePhoneVerificationSuccess = (result) => {
    console.log('✅ Phone verification successful:', result)
    toast.success('Mobile number verified successfully!')
    setPhoneVerificationModalOpen(false)

    // Refresh user data to get updated verification status
    setTimeout(() => {
      navigate('/dashboard')
    }, 1000)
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

        {/* Right Side - Registration Form */}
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
                Create your account as a Company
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
                {/* Full Name Field */}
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
                    Full name
                  </Typography>
                  <TextField
                    fullWidth
                    id="full_name"
                    autoComplete="name"
                    placeholder="Enter your full name"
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
                    {...register('full_name', {
                      required: 'Full name is required',
                      minLength: {
                        value: 2,
                        message: 'Full name must be at least 2 characters'
                      }
                    })}
                    error={!!errors.full_name}
                    helperText={errors.full_name?.message}
                  />
                </Box>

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
                    placeholder="Enter email address"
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

                {/* Mobile Number Field */}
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
                    Mobile Number
                  </Typography>
                  <TextField
                    fullWidth
                    id="mobile_no"
                    autoComplete="tel"
                    placeholder="Enter mobile number"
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
                    {...register('mobile_no', {
                      required: 'Mobile number is required',
                      pattern: {
                        value: /^\+?[1-9]\d{1,14}$/,
                        message: 'Invalid mobile number'
                      }
                    })}
                    error={!!errors.mobile_no}
                    helperText={errors.mobile_no?.message}
                  />
                </Box>

                {/* Gender Field */}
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
                    Gender
                  </Typography>
                  <FormControl fullWidth>
                    <Select
                      id="gender"
                      value={watch('gender') || 'm'}
                      sx={{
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
                      }}
                      {...register('gender', {
                        required: 'Gender is required'
                      })}
                      error={!!errors.gender}
                    >
                      <MenuItem value="m">Male</MenuItem>
                      <MenuItem value="f">Female</MenuItem>
                      <MenuItem value="o">Other</MenuItem>
                    </Select>
                    {errors.gender && (
                      <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75 }}>
                        {errors.gender.message}
                      </Typography>
                    )}
                  </FormControl>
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
                    autoComplete="new-password"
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

                {/* Confirm Password Field */}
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
                    Confirm Password
                  </Typography>
                  <TextField
                    fullWidth
                    type={showPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    autoComplete="new-password"
                    placeholder="Confirm password"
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
                    {...register('confirmPassword', {
                      required: 'Please confirm your password',
                      validate: value => value === watch('password') || 'Passwords do not match'
                    })}
                    error={!!errors.confirmPassword}
                    helperText={errors.confirmPassword?.message}
                  />
                </Box>

                {/* Terms & Policy Checkbox */}
                <FormControlLabel
                  control={
                    <Checkbox
                      {...register('terms', { required: 'You must agree to the terms' })}
                      sx={{ color: '#1976d2' }}
                    />
                  }
                  label={
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: '0.875rem',
                        color: '#666'
                      }}
                    >
                      I've read and agree with your{' '}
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
                        Terms of Services
                      </Link>
                    </Typography>
                  }
                  sx={{ mt: 2, mb: 2 }}
                />
                {errors.terms && (
                  <Typography variant="caption" color="error" sx={{ display: 'block', mb: 2 }}>
                    {errors.terms.message}
                  </Typography>
                )}

                {/* Register Button */}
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
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Account'}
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
                    Already have an account ?{' '}
                    <Link
                      component="button"
                      onClick={() => navigate('/login')}
                      sx={{
                        color: '#1976d2',
                        textDecoration: 'none',
                        fontWeight: 500,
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

      {/* Verification Modal */}
      <VerificationModal
        open={verificationModalOpen}
        onClose={() => setVerificationModalOpen(false)}
        onVerify={handleVerifyOTP}
        userEmail={userData?.email}
        userMobile={userData?.mobile}
        loading={loading}
      />

      {/* Phone Verification Modal */}
      {userData?.mobile && (
        <PhoneVerificationModal
          open={phoneVerificationModalOpen}
          onClose={() => setPhoneVerificationModalOpen(false)}
          onSuccess={handlePhoneVerificationSuccess}
          phoneNumber={userData.mobile}
        />
      )}
    </Box>
  )
}

export default Register