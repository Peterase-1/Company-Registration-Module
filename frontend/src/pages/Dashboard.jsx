import React, { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  AppBar,
  Toolbar,
  IconButton,
  Avatar,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Badge
} from '@mui/material'
import {
  Business,
  Person,
  Settings,
  Logout,
  Dashboard as DashboardIcon,
  Email,
  Phone,
  LocationOn,
  Language,
  CheckCircle,
  Warning,
  Add,
  CalendarToday
} from '@mui/icons-material'
import { FaUser, FaBuilding, FaGlobe, FaAt, FaEdit, FaCamera, FaLinkedin, FaTwitter, FaFacebook, FaInstagram, FaYoutube, FaGithub } from 'react-icons/fa'
import { getCompanyProfile } from '../store/slices/companySlice'
import { logoutUser, getUserProfile } from '../store/slices/authSlice'

const Dashboard = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)
  const { company, loading, error } = useSelector((state) => state.company)
  const userProfileFetched = useRef(false)

  useEffect(() => {
    console.log('🏢 Dashboard - Fetching company profile...')
    dispatch(getCompanyProfile())
  }, [dispatch])

  useEffect(() => {
    // Fetch user profile if not already loaded and not already fetched
    if (!user && !userProfileFetched.current) {
      console.log('👤 Dashboard - Fetching user profile...')
      userProfileFetched.current = true
      dispatch(getUserProfile())
    }
  }, [dispatch, user])

  useEffect(() => {
    console.log('🏢 Dashboard - Company data changed:', company)
    if (company) {
      console.log('🖼️ Logo URL:', company.logo_url)
      console.log('🖼️ Banner URL:', company.banner_url)
      console.log('🏢 Company name:', company.company_name)
      console.log('🔍 Full company object keys:', Object.keys(company))
      console.log('🔍 Company object:', JSON.stringify(company, null, 2))
    }
  }, [company])

  useEffect(() => {
    console.log('👤 Dashboard - User data:', user)
    console.log('📧 Email verified:', user?.is_mail_verified)
    console.log('📱 Mobile verified:', user?.is_mo_verified)
  }, [user])

  const handleLogout = () => {
    dispatch(logoutUser())
    navigate('/login')
  }

  const handleSettings = () => {
    navigate('/settings')
  }

  const handleRefreshCompany = () => {
    console.log('🔄 Refreshing company data...')
    dispatch(getCompanyProfile())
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
            <Box sx={{
              width: 40,
              height: 40,
              bgcolor: '#1976d2',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Business sx={{ color: 'white', fontSize: 24 }} />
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
              Jobpilot
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              onClick={handleRefreshCompany}
              sx={{
                color: '#666666',
                '&:hover': {
                  backgroundColor: 'rgba(25, 118, 210, 0.08)',
                  color: '#1976d2'
                }
              }}
              title="Refresh Company Data"
            >
              <Business />
            </IconButton>
            <IconButton
              onClick={handleSettings}
              sx={{
                color: '#666666',
                '&:hover': {
                  backgroundColor: 'rgba(25, 118, 210, 0.08)',
                  color: '#1976d2'
                }
              }}
            >
              <Settings />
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

        {/* Company Profile Section */}
        {company && (
          <Box sx={{ mb: 6 }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: '12px',
                border: '1px solid #e0e0e0',
                backgroundColor: '#ffffff',
                overflow: 'hidden'
              }}
            >
              {/* Banner Section */}
              <Box
                sx={{
                  height: 240,
                  background: company.banner_url && company.banner_url !== 'null' && company.banner_url !== ''
                    ? `url(${company.banner_url}) center/cover`
                    : '#e0e0e0',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {(!company.banner_url || company.banner_url === 'null' || company.banner_url === '') && (
                  <Box sx={{ textAlign: 'center', color: '#000000' }}>
                    <FaCamera size={32} style={{ marginBottom: 8, opacity: 0.6 }} />
                    <Typography variant="body2" sx={{ fontWeight: 500, fontFamily: 'Inter, sans-serif', opacity: 0.7, color: '#000000' }}>
                      Company Banner
                    </Typography>
                  </Box>
                )}
                <IconButton
                  sx={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    width: 32,
                    height: 32,
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 1)'
                    }
                  }}
                  onClick={() => navigate('/update-company-profile')}
                >
                  <FaCamera size={14} color="#1976d2" />
                </IconButton>
              </Box>

              {/* Company Profile Section */}
              <Box sx={{ p: 3, position: 'relative' }}>
                {/* Company Logo */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -60,
                    left: 24,
                    width: 120,
                    height: 120,
                    borderRadius: '50%',
                    border: '5px solid white',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  {company.logo_url && company.logo_url !== 'null' && company.logo_url !== '' ? (
                    <Box
                      component="img"
                      src={company.logo_url}
                      alt="Company Logo"
                      onError={(e) => {
                        console.log('❌ Logo image failed to load:', company.logo_url)
                        e.target.style.display = 'none'
                      }}
                      onLoad={() => {
                        console.log('✅ Logo image loaded successfully:', company.logo_url)
                      }}
                      sx={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        objectFit: 'cover'
                      }}
                    />
                  ) : (
                    <Business sx={{ fontSize: 48, color: '#1976d2' }} />
                  )}
                </Box>

                {/* Edit Logo Button */}
                <IconButton
                  sx={{
                    position: 'absolute',
                    top: -30,
                    left: 120,
                    width: 32,
                    height: 32,
                    backgroundColor: '#1976d2',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: '#1565c0'
                    }
                  }}
                  onClick={() => navigate('/update-company-profile')}
                >
                  <FaEdit size={14} />
                </IconButton>

                {/* Company Information */}
                <Box sx={{ mt: 7 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      color: '#000000',
                      fontSize: '1.5rem',
                      fontFamily: 'Inter, sans-serif',
                      mb: 0.5
                    }}
                  >
                    {company.company_name}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#000000',
                      fontSize: '1rem',
                      fontFamily: 'Inter, sans-serif',
                      mb: 3,
                      opacity: 0.7
                    }}
                  >
                    {company.industry}
                  </Typography>


                  {/* Status Chips */}
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Chip
                      label="Verified Company"
                      sx={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.75rem',
                        height: 24,
                        backgroundColor: '#e0e0e0',
                        color: '#000000',
                        fontWeight: 500
                      }}
                    />
                    {company.website && (
                      <Chip
                        label="Website Available"
                        sx={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '0.75rem',
                          height: 24,
                          backgroundColor: '#e0e0e0',
                          color: '#000000',
                          fontWeight: 500
                        }}
                      />
                    )}
                    {company.social_links && Object.keys(company.social_links).length > 0 && (
                      <Chip
                        label="Social Media Connected"
                        sx={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '0.75rem',
                          height: 24,
                          backgroundColor: '#e0e0e0',
                          color: '#000000',
                          fontWeight: 500
                        }}
                      />
                    )}
                  </Box>
                </Box>
              </Box>
            </Paper>
          </Box>
        )}


        <Grid container spacing={3}>
          {/* User Profile Card */}
          <Grid item xs={12} md={4}>
            <Card
              elevation={0}
              sx={{
                borderRadius: '12px',
                border: '1px solid #e0e0e0',
                backgroundColor: '#ffffff',
                fontFamily: 'Inter, sans-serif'
              }}
            >
              <CardContent sx={{ p: 6 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 6 }}>
                  <Avatar
                    src={user?.profile_picture_url}
                    sx={{
                      bgcolor: '#1976d2',
                      mr: 2,
                      width: 56,
                      height: 56,
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      fontFamily: 'Inter, sans-serif'
                    }}
                  >
                    {user?.profile_picture_url ? null : <Person sx={{ fontSize: 30, color: '#ffffff' }} />}
                    {!user?.profile_picture_url && user?.full_name?.charAt(0)?.toUpperCase()}
                  </Avatar>
                  <Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: '#1a1a1a',
                        fontSize: '1.125rem',
                        fontFamily: 'Inter, sans-serif'
                      }}
                    >
                      {user?.full_name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#666666',
                        fontSize: '0.875rem',
                        fontFamily: 'Inter, sans-serif'
                      }}
                    >
                      Company Owner
                    </Typography>
                  </Box>
                </Box>

                <List dense>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Email sx={{ color: '#666666' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography sx={{
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}>
                          {user?.email}
                        </Typography>
                      }
                      secondary={
                        <Typography sx={{
                          color: '#666666',
                          fontSize: '0.75rem',
                          fontFamily: 'Inter, sans-serif'
                        }}>
                          Email Address
                        </Typography>
                      }
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Phone sx={{ color: '#666666' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography sx={{
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}>
                          {user?.mobile_no}
                        </Typography>
                      }
                      secondary={
                        <Typography sx={{
                          color: '#666666',
                          fontSize: '0.75rem',
                          fontFamily: 'Inter, sans-serif'
                        }}>
                          Mobile Number
                        </Typography>
                      }
                    />
                  </ListItem>
                </List>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip
                    icon={user?.is_mail_verified ? <CheckCircle /> : <Warning />}
                    label={user?.is_mail_verified ? 'Email Verified' : 'Email Not Verified'}
                    size="small"
                    sx={{
                      backgroundColor: '#9e9e9e',
                      color: '#ffffff',
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 500
                    }}
                  />
                  <Chip
                    icon={user?.is_mo_verified ? <CheckCircle /> : <Warning />}
                    label={user?.is_mo_verified ? 'Mobile Verified' : 'Mobile Not Verified'}
                    size="small"
                    sx={{
                      backgroundColor: '#9e9e9e',
                      color: '#ffffff',
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 500
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Company Profile Card */}
          <Grid item xs={12} md={8}>
            <Card
              elevation={0}
              sx={{
                borderRadius: '12px',
                border: '1px solid #e0e0e0',
                backgroundColor: '#ffffff',
                fontFamily: 'Inter, sans-serif'
              }}
            >
              <CardContent sx={{ p: 6 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: '#1a1a1a',
                      fontSize: '1.125rem',
                      fontFamily: 'Inter, sans-serif'
                    }}
                  >
                    Company Profile
                  </Typography>
                  <Button
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={() => navigate(company ? '/update-company-profile' : '/company-registration')}
                    size="small"
                    sx={{
                      borderColor: '#e0e0e0',
                      color: '#666',
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 500,
                      textTransform: 'none',
                      borderRadius: '8px',
                      '&:hover': {
                        borderColor: '#1976d2',
                        backgroundColor: 'rgba(25, 118, 210, 0.08)',
                        color: '#1976d2'
                      }
                    }}
                  >
                    {company ? 'Update Profile' : 'Complete Registration'}
                  </Button>
                </Box>

                {loading ? (
                  <Box display="flex" justifyContent="center" p={4}>
                    <CircularProgress />
                  </Box>
                ) : error ? (
                  <Alert severity="error">{error}</Alert>
                ) : company ? (
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                        <Business sx={{ mr: 2, color: '#1976d2', width: 20, height: 20 }} />
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#666666',
                              fontSize: '0.75rem',
                              mb: 0.5,
                              fontFamily: 'Inter, sans-serif'
                            }}
                          >
                            Company Name
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              fontWeight: 700,
                              color: '#1a1a1a',
                              fontSize: '0.875rem',
                              fontFamily: 'Inter, sans-serif'
                            }}
                          >
                            {company.company_name}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                        <DashboardIcon sx={{ mr: 2, color: '#1976d2', width: 20, height: 20 }} />
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#666666',
                              fontSize: '0.75rem',
                              mb: 0.5,
                              fontFamily: 'Inter, sans-serif'
                            }}
                          >
                            Industry
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              fontWeight: 700,
                              color: '#1a1a1a',
                              fontSize: '0.875rem',
                              fontFamily: 'Inter, sans-serif'
                            }}
                          >
                            {company.industry}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                        <LocationOn sx={{ mr: 2, color: '#1976d2', width: 20, height: 20 }} />
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#666666',
                              fontSize: '0.75rem',
                              mb: 0.5,
                              fontFamily: 'Inter, sans-serif'
                            }}
                          >
                            Address
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              fontWeight: 700,
                              color: '#1a1a1a',
                              fontSize: '0.875rem',
                              fontFamily: 'Inter, sans-serif'
                            }}
                          >
                            {company.address}
                            {company.city && `, ${company.city}`}
                            {company.state && `, ${company.state}`}
                            {company.postal_code && ` ${company.postal_code}`}
                            {company.country && `, ${company.country}`}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    {/* Contact Information */}
                    {(company.phone_number || company.email) && (
                      <Grid item xs={12}>
                        <Typography
                          variant="body2"
                          sx={{
                            color: '#666666',
                            fontSize: '0.75rem',
                            mb: 1,
                            fontFamily: 'Inter, sans-serif'
                          }}
                        >
                          Contact Information
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                          {company.phone_number && (
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Phone sx={{ mr: 2, color: '#1976d2', width: 16, height: 16 }} />
                              <Typography
                                variant="body1"
                                sx={{
                                  fontWeight: 700,
                                  color: '#1a1a1a',
                                  fontSize: '0.875rem',
                                  fontFamily: 'Inter, sans-serif'
                                }}
                              >
                                {company.phone_number}
                              </Typography>
                            </Box>
                          )}
                          {company.email && (
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Email sx={{ mr: 2, color: '#1976d2', width: 16, height: 16 }} />
                              <Typography
                                variant="body1"
                                sx={{
                                  fontWeight: 700,
                                  color: '#1a1a1a',
                                  fontSize: '0.875rem',
                                  fontFamily: 'Inter, sans-serif'
                                }}
                              >
                                {company.email}
                              </Typography>
                            </Box>
                          )}
                        </Box>
                      </Grid>
                    )}

                    {company.website && (
                      <Grid item xs={12}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                          <Language sx={{ mr: 2, color: '#1976d2', width: 20, height: 20 }} />
                          <Box>
                            <Typography
                              variant="body2"
                              sx={{
                                color: '#666666',
                                fontSize: '0.75rem',
                                mb: 0.5,
                                fontFamily: 'Inter, sans-serif'
                              }}
                            >
                              Website
                            </Typography>
                            <Typography
                              variant="body1"
                              sx={{
                                fontWeight: 700,
                                color: '#1976d2',
                                cursor: 'pointer',
                                fontSize: '0.875rem',
                                fontFamily: 'Inter, sans-serif',
                                '&:hover': {
                                  textDecoration: 'underline'
                                }
                              }}
                              onClick={() => window.open(company.website, '_blank')}
                            >
                              {company.website}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                    )}

                    {company.founded_date && (
                      <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                          <CalendarToday sx={{ mr: 2, color: '#1976d2', width: 20, height: 20 }} />
                          <Box>
                            <Typography
                              variant="body2"
                              sx={{
                                color: '#666666',
                                fontSize: '0.75rem',
                                mb: 0.5,
                                fontFamily: 'Inter, sans-serif'
                              }}
                            >
                              Founded
                            </Typography>
                            <Typography
                              variant="body1"
                              sx={{
                                fontWeight: 700,
                                color: '#1a1a1a',
                                fontSize: '0.875rem',
                                fontFamily: 'Inter, sans-serif'
                              }}
                            >
                              {new Date(company.founded_date).getFullYear()}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                    )}

                    {company.description && (
                      <Grid item xs={12}>
                        <Typography
                          variant="body2"
                          sx={{
                            color: '#666666',
                            fontSize: '0.75rem',
                            mb: 1,
                            fontFamily: 'Inter, sans-serif'
                          }}
                        >
                          Description
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{
                            color: '#1a1a1a',
                            fontSize: '0.875rem',
                            fontFamily: 'Inter, sans-serif'
                          }}
                        >
                          {company.description}
                        </Typography>
                      </Grid>
                    )}

                    {/* Social Media Links */}
                    {company.social_links && Object.keys(company.social_links).length > 0 && (
                      <Grid item xs={12}>
                        <Typography
                          variant="body2"
                          sx={{
                            color: '#666666',
                            fontSize: '0.75rem',
                            mb: 1,
                            fontFamily: 'Inter, sans-serif'
                          }}
                        >
                          Social Media
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                          {Object.entries(company.social_links).map(([platform, url]) => {
                            if (!url) return null
                            const platformIcons = {
                              linkedin: <FaLinkedin size={14} />,
                              twitter: <FaTwitter size={14} />,
                              facebook: <FaFacebook size={14} />,
                              instagram: <FaInstagram size={14} />,
                              youtube: <FaYoutube size={14} />,
                              github: <FaGithub size={14} />
                            }
                            return (
                              <Chip
                                key={platform}
                                icon={platformIcons[platform]}
                                label={platform.charAt(0).toUpperCase() + platform.slice(1)}
                                size="small"
                                sx={{
                                  fontFamily: 'Inter, sans-serif',
                                  fontSize: '0.75rem',
                                  height: 24,
                                  backgroundColor: '#e0e0e0',
                                  color: '#000000',
                                  fontWeight: 500,
                                  cursor: 'pointer',
                                  '&:hover': {
                                    backgroundColor: '#1976d2',
                                    color: '#ffffff'
                                  }
                                }}
                                onClick={() => window.open(url, '_blank')}
                              />
                            )
                          })}
                        </Box>
                      </Grid>
                    )}
                  </Grid>
                ) : (
                  <Alert
                    severity="info"
                    sx={{
                      borderRadius: '8px',
                      backgroundColor: 'rgba(25, 118, 210, 0.1)',
                      border: '1px solid rgba(25, 118, 210, 0.2)',
                      fontFamily: 'Inter, sans-serif',
                      '& .MuiAlert-message': {
                        width: '100%'
                      }
                    }}
                  >
                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{
                        color: '#1a1a1a',
                        fontWeight: 700,
                        fontSize: '1.125rem',
                        fontFamily: 'Inter, sans-serif'
                      }}
                    >
                      Complete Your Company Registration
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        mb: 2,
                        color: '#666666',
                        fontSize: '0.875rem',
                        fontFamily: 'Inter, sans-serif'
                      }}
                    >
                      You haven't set up your company profile yet. Complete the registration process to access all features.
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<Add />}
                      onClick={() => navigate('/company-registration')}
                      sx={{
                        mt: 1,
                        bgcolor: '#1976d2',
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 500,
                        textTransform: 'none',
                        px: 4,
                        py: 1.5,
                        borderRadius: '8px',
                        '&:hover': {
                          bgcolor: '#1565c0'
                        }
                      }}
                    >
                      Start Registration
                    </Button>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default Dashboard
