import React, { useState, useEffect } from 'react'
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Avatar,
  IconButton,
  Divider,
  Switch,
  FormControlLabel,
  Alert,
  Snackbar,
  LinearProgress
} from '@mui/material'
import {
  Person,
  Business,
  Email,
  Phone,
  LocationOn,
  Save,
  Edit,
  CameraAlt,
  Security,
  Notifications,
  Settings as SettingsIcon,
  Logout,
  Dashboard as DashboardIcon,
  ArrowBack
} from '@mui/icons-material'
import { FaUser, FaBuilding, FaShieldAlt, FaBell, FaEdit, FaSave, FaCamera } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { updateUserProfile, getUserProfile, logoutUser, uploadProfilePicture } from '../store/slices/authSlice'
import { updateCompanyProfile, getCompanyProfile } from '../store/slices/companySlice'
import { useNavigate } from 'react-router-dom'
import ImageUploader from '../components/ImageUploader'

const Settings = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, loading: userLoading } = useSelector((state) => state.auth)
  const { company, loading: companyLoading } = useSelector((state) => state.company)

  const [userFormData, setUserFormData] = useState({
    full_name: '',
    email: '',
    mobile_no: '',
    gender: ''
  })

  const [companyFormData, setCompanyFormData] = useState({
    company_name: '',
    industry: '',
    website: '',
    description: '',
    address: '',
    city: '',
    state: '',
    country: '',
    postal_code: '',
    phone_country_code: '',
    phone_number: '',
    email: ''
  })

  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    profileVisibility: true
  })

  const [activeTab, setActiveTab] = useState('profile')
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (user) {
      setUserFormData({
        full_name: user.full_name || '',
        email: user.email || '',
        mobile_no: user.mobile_no || '',
        gender: user.gender || ''
      })
    }
  }, [user])

  useEffect(() => {
    if (company) {
      setCompanyFormData({
        company_name: company.company_name || '',
        industry: company.industry || '',
        website: company.website || '',
        description: company.description || '',
        address: company.address || '',
        city: company.city || '',
        state: company.state || '',
        country: company.country || '',
        postal_code: company.postal_code || '',
        phone_country_code: company.phone_country_code || '',
        phone_number: company.phone_number || '',
        email: company.email || ''
      })
    }
  }, [company])

  const handleUserFormChange = (e) => {
    setUserFormData({
      ...userFormData,
      [e.target.name]: e.target.value
    })
  }

  const handleCompanyFormChange = (e) => {
    setCompanyFormData({
      ...companyFormData,
      [e.target.name]: e.target.value
    })
  }

  const handleSettingsChange = (setting) => (e) => {
    setSettings({
      ...settings,
      [setting]: e.target.checked
    })
  }

  const handleSaveUserProfile = async () => {
    try {
      await dispatch(updateUserProfile(userFormData)).unwrap()
      setSnackbar({ open: true, message: 'Profile updated successfully!', severity: 'success' })
      setIsEditing(false)
    } catch (error) {
      setSnackbar({ open: true, message: 'Failed to update profile', severity: 'error' })
    }
  }

  const handleSaveCompanyProfile = async () => {
    try {
      await dispatch(updateCompanyProfile(companyFormData)).unwrap()
      setSnackbar({ open: true, message: 'Company profile updated successfully!', severity: 'success' })
      setIsEditing(false)
    } catch (error) {
      setSnackbar({ open: true, message: 'Failed to update company profile', severity: 'error' })
    }
  }

  const handleImageUpload = async (file, type) => {
    try {
      console.log('📸 Uploading image:', file.name, 'Type:', type)
      
      if (type === 'profile') {
        // Upload profile picture to Cloudinary
        const result = await dispatch(uploadProfilePicture(file)).unwrap()
        console.log('✅ Profile picture uploaded:', result)
        setSnackbar({ open: true, message: 'Profile picture uploaded successfully', severity: 'success' })
      } else if (type === 'logo') {
        // For company logo, use the existing company image upload logic
        const reader = new FileReader()
        reader.onloadend = () => {
          setCompanyFormData({ ...companyFormData, logo_url: reader.result })
        }
        reader.readAsDataURL(file)
        setSnackbar({ open: true, message: 'Logo updated successfully', severity: 'success' })
      } else if (type === 'banner') {
        // For company banner, use the existing company image upload logic
        const reader = new FileReader()
        reader.onloadend = () => {
          setCompanyFormData({ ...companyFormData, banner_url: reader.result })
        }
        reader.readAsDataURL(file)
        setSnackbar({ open: true, message: 'Banner updated successfully', severity: 'success' })
      }
    } catch (error) {
      console.error('❌ Image upload failed:', error)
      setSnackbar({ open: true, message: 'Failed to upload image', severity: 'error' })
    }
  }

  const tabs = [
    { id: 'profile', label: 'Personal Profile', icon: <FaUser /> },
    { id: 'company', label: 'Company Profile', icon: <FaBuilding /> },
    { id: 'security', label: 'Security', icon: <FaShieldAlt /> },
    { id: 'notifications', label: 'Notifications', icon: <FaBell /> }
  ]

  const handleLogout = () => {
    dispatch(logoutUser())
    navigate('/login')
  }

  const handleBackToDashboard = () => {
    navigate('/dashboard')
  }

  if (userLoading || companyLoading) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#ffffff' }}>
        <LinearProgress />
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
          <Typography sx={{ color: '#666', fontFamily: 'Inter, sans-serif' }}>Loading settings...</Typography>
        </Box>
      </Box>
    )
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#ffffff' }}>
      {/* Header */}
      <Box sx={{
        bgcolor: 'white',
        borderBottom: '1px solid #e0e0e0',
        px: 4,
        py: 2
      }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              onClick={handleBackToDashboard}
              sx={{
                color: '#666666',
                '&:hover': {
                  backgroundColor: 'rgba(25, 118, 210, 0.08)',
                  color: '#1976d2'
                }
              }}
            >
              <ArrowBack />
            </IconButton>
            <Box sx={{
              width: 40,
              height: 40,
              bgcolor: '#1976d2',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <SettingsIcon sx={{ color: 'white', fontSize: 24 }} />
            </Box>
            <Typography
              variant="h6"
              component="div"
              sx={{
                color: '#1a1a1a',
                fontWeight: 700,
                fontSize: '1.5rem',
                fontFamily: 'Inter, sans-serif'
              }}
            >
              Settings
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              onClick={handleBackToDashboard}
              sx={{
                color: '#666666',
                '&:hover': {
                  backgroundColor: 'rgba(25, 118, 210, 0.08)',
                  color: '#1976d2'
                }
              }}
            >
              <DashboardIcon />
            </IconButton>
            <IconButton
              onClick={handleLogout}
              sx={{
                color: '#666666',
                '&:hover': {
                  backgroundColor: 'rgba(25, 118, 210, 0.08)',
                  color: '#1976d2'
                }
              }}
            >
              <Logout />
            </IconButton>
          </Box>
        </Box>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, bgcolor: '#ffffff' }}>

        <Grid container spacing={3}>
          {/* Sidebar */}
          <Grid item xs={12} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '12px',
                border: '1px solid #e0e0e0',
                backgroundColor: '#ffffff'
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  mb: 3,
                  fontWeight: 700,
                  color: '#1a1a1a',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '1.1rem'
                }}
              >
                Settings
              </Typography>
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  fullWidth
                  startIcon={tab.icon}
                  onClick={() => setActiveTab(tab.id)}
                  sx={{
                    justifyContent: 'flex-start',
                    mb: 1,
                    py: 1.5,
                    px: 2,
                    color: activeTab === tab.id ? '#1976d2' : '#666',
                    bgcolor: activeTab === tab.id ? 'rgba(25, 118, 210, 0.08)' : 'transparent',
                    borderRadius: '8px',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: activeTab === tab.id ? 600 : 500,
                    fontSize: '0.95rem',
                    '&:hover': {
                      bgcolor: 'rgba(25, 118, 210, 0.08)',
                      color: '#1976d2'
                    }
                  }}
                >
                  {tab.label}
                </Button>
              ))}
            </Paper>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12} md={9}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                borderRadius: '12px',
                border: '1px solid #e0e0e0',
                backgroundColor: '#ffffff'
              }}
            >
              {/* Personal Profile Tab */}
              {activeTab === 'profile' && (
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        color: '#1a1a1a',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '1.5rem'
                      }}
                    >
                      Personal Profile
                    </Typography>
                    <Button
                      variant={isEditing ? 'contained' : 'outlined'}
                      startIcon={isEditing ? <FaSave /> : <FaEdit />}
                      onClick={isEditing ? handleSaveUserProfile : () => setIsEditing(true)}
                      sx={{
                        borderRadius: '8px',
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 600,
                        px: 3,
                        py: 1,
                        textTransform: 'none',
                        fontSize: '0.95rem'
                      }}
                    >
                      {isEditing ? 'Save Changes' : 'Edit Profile'}
                    </Button>
                  </Box>

                  <Grid container spacing={3}>
                    <Grid item xs={12} md={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Avatar
                          src={user?.profile_picture_url}
                          sx={{
                            width: 120,
                            height: 120,
                            mx: 'auto',
                            mb: 3,
                            bgcolor: '#1976d2',
                            fontSize: '2.5rem',
                            fontWeight: 700,
                            fontFamily: 'Inter, sans-serif'
                          }}
                        >
                          {user?.full_name?.charAt(0) || 'U'}
                        </Avatar>
                        <ImageUploader
                          onImageSelect={(file) => handleImageUpload(file, 'profile')}
                          accept="image/*"
                          buttonText="Change Photo"
                          variant="outlined"
                          size="small"
                        />
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={8}>
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            label="Full Name"
                            name="full_name"
                            value={userFormData.full_name}
                            onChange={handleUserFormChange}
                            disabled={!isEditing}
                            variant="outlined"
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                borderRadius: '8px',
                                fontFamily: 'Inter, sans-serif'
                              },
                              '& .MuiInputLabel-root': {
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 500
                              }
                            }}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            label="Email"
                            name="email"
                            value={userFormData.email}
                            onChange={handleUserFormChange}
                            disabled={!isEditing}
                            variant="outlined"
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                borderRadius: '8px',
                                fontFamily: 'Inter, sans-serif'
                              },
                              '& .MuiInputLabel-root': {
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 500
                              }
                            }}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            label="Mobile Number"
                            name="mobile_no"
                            value={userFormData.mobile_no}
                            onChange={handleUserFormChange}
                            disabled={!isEditing}
                            variant="outlined"
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                borderRadius: '8px',
                                fontFamily: 'Inter, sans-serif'
                              },
                              '& .MuiInputLabel-root': {
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 500
                              }
                            }}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            label="Gender"
                            name="gender"
                            value={userFormData.gender}
                            onChange={handleUserFormChange}
                            disabled={!isEditing}
                            variant="outlined"
                            select
                            SelectProps={{ native: true }}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                borderRadius: '8px',
                                fontFamily: 'Inter, sans-serif'
                              },
                              '& .MuiInputLabel-root': {
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 500
                              }
                            }}
                          >
                            <option value="">Select Gender</option>
                            <option value="M">Male</option>
                            <option value="F">Female</option>
                            <option value="O">Other</option>
                          </TextField>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                </Box>
              )}

              {/* Company Profile Tab */}
              {activeTab === 'company' && (
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        color: '#1a1a1a',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '1.5rem'
                      }}
                    >
                      Company Profile
                    </Typography>
                    <Button
                      variant={isEditing ? 'contained' : 'outlined'}
                      startIcon={isEditing ? <FaSave /> : <FaEdit />}
                      onClick={isEditing ? handleSaveCompanyProfile : () => setIsEditing(true)}
                      sx={{
                        borderRadius: '8px',
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 600,
                        px: 3,
                        py: 1,
                        textTransform: 'none',
                        fontSize: '0.95rem'
                      }}
                    >
                      {isEditing ? 'Save Changes' : 'Edit Company'}
                    </Button>
                  </Box>

                  {company ? (
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={4}>
                        <Box sx={{ textAlign: 'center' }}>
                          <Box
                            sx={{
                              width: 120,
                              height: 120,
                              mx: 'auto',
                              mb: 3,
                              borderRadius: '12px',
                              bgcolor: '#e0e0e0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              position: 'relative',
                              border: '2px solid #e0e0e0'
                            }}
                          >
                            <Business sx={{ fontSize: 48, color: '#666' }} />
                            <IconButton
                              sx={{
                                position: 'absolute',
                                bottom: -10,
                                right: -10,
                                bgcolor: '#1976d2',
                                color: 'white',
                                borderRadius: '50%',
                                width: 32,
                                height: 32,
                                '&:hover': {
                                  bgcolor: '#1565c0',
                                  transform: 'scale(1.1)'
                                }
                              }}
                            >
                              <FaCamera fontSize="small" />
                            </IconButton>
                          </Box>
                          <ImageUploader
                            onImageSelect={(file) => handleImageUpload(file, 'logo')}
                            accept="image/*"
                            buttonText="Change Logo"
                            variant="outlined"
                            size="small"
                          />
                        </Box>
                      </Grid>

                      <Grid item xs={12} md={8}>
                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}>
                            <TextField
                              fullWidth
                              label="Company Name"
                              name="company_name"
                              value={companyFormData.company_name}
                              onChange={handleCompanyFormChange}
                              disabled={!isEditing}
                              variant="outlined"
                              sx={{
                                '& .MuiOutlinedInput-root': {
                                  borderRadius: '8px',
                                  fontFamily: 'Inter, sans-serif'
                                },
                                '& .MuiInputLabel-root': {
                                  fontFamily: 'Inter, sans-serif',
                                  fontWeight: 500
                                }
                              }}
                            />
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <TextField
                              fullWidth
                              label="Industry"
                              name="industry"
                              value={companyFormData.industry}
                              onChange={handleCompanyFormChange}
                              disabled={!isEditing}
                              variant="outlined"
                              sx={{
                                '& .MuiOutlinedInput-root': {
                                  borderRadius: '8px',
                                  fontFamily: 'Inter, sans-serif'
                                },
                                '& .MuiInputLabel-root': {
                                  fontFamily: 'Inter, sans-serif',
                                  fontWeight: 500
                                }
                              }}
                            />
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <TextField
                              fullWidth
                              label="Website"
                              name="website"
                              value={companyFormData.website}
                              onChange={handleCompanyFormChange}
                              disabled={!isEditing}
                              variant="outlined"
                              sx={{
                                '& .MuiOutlinedInput-root': {
                                  borderRadius: '8px',
                                  fontFamily: 'Inter, sans-serif'
                                },
                                '& .MuiInputLabel-root': {
                                  fontFamily: 'Inter, sans-serif',
                                  fontWeight: 500
                                }
                              }}
                            />
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <TextField
                              fullWidth
                              label="Email"
                              name="email"
                              value={companyFormData.email}
                              onChange={handleCompanyFormChange}
                              disabled={!isEditing}
                              variant="outlined"
                              sx={{
                                '& .MuiOutlinedInput-root': {
                                  borderRadius: '8px',
                                  fontFamily: 'Inter, sans-serif'
                                },
                                '& .MuiInputLabel-root': {
                                  fontFamily: 'Inter, sans-serif',
                                  fontWeight: 500
                                }
                              }}
                            />
                          </Grid>
                          <Grid item xs={12}>
                            <TextField
                              fullWidth
                              label="Description"
                              name="description"
                              value={companyFormData.description}
                              onChange={handleCompanyFormChange}
                              disabled={!isEditing}
                              variant="outlined"
                              multiline
                              rows={3}
                              sx={{
                                '& .MuiOutlinedInput-root': {
                                  borderRadius: '8px',
                                  fontFamily: 'Inter, sans-serif'
                                },
                                '& .MuiInputLabel-root': {
                                  fontFamily: 'Inter, sans-serif',
                                  fontWeight: 500
                                }
                              }}
                            />
                          </Grid>
                        </Grid>
                      </Grid>
                    </Grid>
                  ) : (
                    <Alert severity="info" sx={{ mb: 2 }}>
                      No company profile found. <Button onClick={() => navigate('/company-registration')}>Create one here</Button>
                    </Alert>
                  )}
                </Box>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      color: '#1a1a1a',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '1.5rem',
                      mb: 4
                    }}
                  >
                    Security Settings
                  </Typography>

                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <Paper
                        elevation={0}
                        sx={{
                          p: 3,
                          border: '1px solid #e0e0e0',
                          borderRadius: '12px',
                          backgroundColor: '#ffffff'
                        }}
                      >
                        <Typography
                          variant="h6"
                          sx={{
                            mb: 1,
                            fontWeight: 600,
                            color: '#1a1a1a',
                            fontFamily: 'Inter, sans-serif'
                          }}
                        >
                          Change Password
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            mb: 3,
                            color: '#666',
                            fontFamily: 'Inter, sans-serif'
                          }}
                        >
                          Update your password to keep your account secure
                        </Typography>
                        <Button
                          variant="outlined"
                          startIcon={<FaShieldAlt />}
                          sx={{
                            borderRadius: '8px',
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 600,
                            px: 3,
                            py: 1,
                            textTransform: 'none',
                            fontSize: '0.95rem'
                          }}
                        >
                          Change Password
                        </Button>
                      </Paper>
                    </Grid>

                    <Grid item xs={12}>
                      <Paper
                        elevation={0}
                        sx={{
                          p: 3,
                          border: '1px solid #e0e0e0',
                          borderRadius: '12px',
                          backgroundColor: '#ffffff'
                        }}
                      >
                        <Typography
                          variant="h6"
                          sx={{
                            mb: 1,
                            fontWeight: 600,
                            color: '#1a1a1a',
                            fontFamily: 'Inter, sans-serif'
                          }}
                        >
                          Two-Factor Authentication
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            mb: 3,
                            color: '#666',
                            fontFamily: 'Inter, sans-serif'
                          }}
                        >
                          Add an extra layer of security to your account
                        </Typography>
                        <Button
                          variant="outlined"
                          sx={{
                            borderRadius: '8px',
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 600,
                            px: 3,
                            py: 1,
                            textTransform: 'none',
                            fontSize: '0.95rem'
                          }}
                        >
                          Enable 2FA
                        </Button>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      color: '#1a1a1a',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '1.5rem',
                      mb: 4
                    }}
                  >
                    Notification Preferences
                  </Typography>

                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <Paper
                        elevation={0}
                        sx={{
                          p: 3,
                          border: '1px solid #e0e0e0',
                          borderRadius: '12px',
                          backgroundColor: '#ffffff'
                        }}
                      >
                        <FormControlLabel
                          control={
                            <Switch
                              checked={settings.emailNotifications}
                              onChange={handleSettingsChange('emailNotifications')}
                            />
                          }
                          label={
                            <Typography sx={{
                              fontFamily: 'Inter, sans-serif',
                              fontWeight: 600,
                              color: '#1a1a1a'
                            }}>
                              Email Notifications
                            </Typography>
                          }
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            color: '#666',
                            fontFamily: 'Inter, sans-serif',
                            mt: 1
                          }}
                        >
                          Receive updates via email
                        </Typography>
                      </Paper>
                    </Grid>

                    <Grid item xs={12}>
                      <Paper
                        elevation={0}
                        sx={{
                          p: 3,
                          border: '1px solid #e0e0e0',
                          borderRadius: '12px',
                          backgroundColor: '#ffffff'
                        }}
                      >
                        <FormControlLabel
                          control={
                            <Switch
                              checked={settings.smsNotifications}
                              onChange={handleSettingsChange('smsNotifications')}
                            />
                          }
                          label={
                            <Typography sx={{
                              fontFamily: 'Inter, sans-serif',
                              fontWeight: 600,
                              color: '#1a1a1a'
                            }}>
                              SMS Notifications
                            </Typography>
                          }
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            color: '#666',
                            fontFamily: 'Inter, sans-serif',
                            mt: 1
                          }}
                        >
                          Receive updates via SMS
                        </Typography>
                      </Paper>
                    </Grid>

                    <Grid item xs={12}>
                      <Paper
                        elevation={0}
                        sx={{
                          p: 3,
                          border: '1px solid #e0e0e0',
                          borderRadius: '12px',
                          backgroundColor: '#ffffff'
                        }}
                      >
                        <FormControlLabel
                          control={
                            <Switch
                              checked={settings.profileVisibility}
                              onChange={handleSettingsChange('profileVisibility')}
                            />
                          }
                          label={
                            <Typography sx={{
                              fontFamily: 'Inter, sans-serif',
                              fontWeight: 600,
                              color: '#1a1a1a'
                            }}>
                              Profile Visibility
                            </Typography>
                          }
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            color: '#666',
                            fontFamily: 'Inter, sans-serif',
                            mt: 1
                          }}
                        >
                          Make your profile visible to other users
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  )
}

export default Settings