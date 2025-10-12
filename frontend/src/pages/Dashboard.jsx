import React, { useEffect } from 'react'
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
  Add
} from '@mui/icons-material'
import { getCompanyProfile } from '../store/slices/companySlice'
import { logoutUser } from '../store/slices/authSlice'

const Dashboard = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)
  const { company, loading, error } = useSelector((state) => state.company)

  useEffect(() => {
    console.log('🏢 Dashboard - Fetching company profile...')
    dispatch(getCompanyProfile())
  }, [dispatch])

  useEffect(() => {
    console.log('🏢 Dashboard - Company data changed:', company)
  }, [company])

  const handleLogout = () => {
    dispatch(logoutUser())
    navigate('/login')
  }

  const handleSettings = () => {
    navigate('/settings')
  }

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: 'hsl(0, 0%, 98%)' }}> {/* Page Background */}
      {/* Top Navigation */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: 'hsl(0, 0%, 100%)', // Card Background
          color: 'hsl(222, 47%, 11%)', // Primary Text
          borderBottom: '1px solid hsl(214, 32%, 91%)' // Default Border
        }}
      >
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                width: 40, // w-10
                height: 40, // h-10
                background: 'hsl(225, 73%, 57%)', // Primary Blue
                borderRadius: '8px', // rounded-lg
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Business sx={{ width: 24, height: 24, color: 'hsl(0, 0%, 100%)' }} />
            </Box>
            <Typography
              variant="h6"
              component="div"
              sx={{
                flexGrow: 1,
                color: 'hsl(222, 47%, 11%)', // Primary Text
                fontWeight: 'bold', // font-bold (700)
                fontSize: '1.5rem' // text-2xl
              }}
            >
              Jobpilot
            </Typography>
          </Box>
          <IconButton
            color="inherit"
            onClick={handleSettings}
            sx={{
              color: 'hsl(215, 16%, 47%)', // Secondary Text (Muted Foreground)
              '&:hover': {
                backgroundColor: 'hsl(210, 17%, 95%)' // Secondary/Muted Background
              }
            }}
          >
            <Settings />
          </IconButton>
          <IconButton
            color="inherit"
            onClick={handleLogout}
            sx={{
              color: 'hsl(215, 16%, 47%)', // Secondary Text (Muted Foreground)
              '&:hover': {
                backgroundColor: 'hsl(210, 17%, 95%)' // Secondary/Muted Background
              }
            }}
          >
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {/* Welcome Section */}
        <Box sx={{ mb: 6 }}> {/* mb-6 (24px) */}
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            sx={{
              fontWeight: 'bold', // font-bold (700)
              color: 'hsl(222, 47%, 11%)', // Primary Text
              fontSize: '1.875rem' // text-3xl (30px)
            }}
          >
            Welcome back, {user?.full_name?.split(' ')[0]}! 👋
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'hsl(215, 16%, 47%)', // Secondary Text (Muted Foreground)
              fontSize: '1rem' // text-base (16px)
            }}
          >
            Here's what's happening with your company today.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* User Profile Card */}
          <Grid item xs={12} md={4}>
            <Card
              elevation={0}
              sx={{
                borderRadius: '8px', // rounded-lg
                border: '1px solid hsl(214, 32%, 91%)', // Default Border
                backgroundColor: 'hsl(0, 0%, 100%)' // Card Background
              }}
            >
              <CardContent sx={{ p: 6 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 6 }}>
                  <Avatar sx={{ bgcolor: 'hsl(225 73% 57%)', mr: 2, width: 56, height: 56 }}>
                    <Person sx={{ fontSize: 30, color: 'hsl(0 0% 100%)' }} />
                  </Avatar>
                  <Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 'bold',
                        color: 'hsl(222 47% 11%)',
                        fontSize: '1.125rem'
                      }}
                    >
                      {user?.full_name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'hsl(215 16% 47%)',
                        fontSize: '0.875rem'
                      }}
                    >
                      Company Owner
                    </Typography>
                  </Box>
                </Box>

                <List dense>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Email sx={{ color: 'hsl(215 16% 47%)' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography sx={{ color: 'hsl(222 47% 11%)', fontSize: '0.875rem' }}>
                          {user?.email}
                        </Typography>
                      }
                      secondary={
                        <Typography sx={{ color: 'hsl(215 16% 47%)', fontSize: '0.75rem' }}>
                          Email Address
                        </Typography>
                      }
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Phone sx={{ color: 'hsl(215 16% 47%)' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography sx={{ color: 'hsl(222 47% 11%)', fontSize: '0.875rem' }}>
                          {user?.mobile_no}
                        </Typography>
                      }
                      secondary={
                        <Typography sx={{ color: 'hsl(215 16% 47%)', fontSize: '0.75rem' }}>
                          Mobile Number
                        </Typography>
                      }
                    />
                  </ListItem>
                </List>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip
                    icon={user?.is_email_verified ? <CheckCircle /> : <Warning />}
                    label={user?.is_email_verified ? 'Email Verified' : 'Email Not Verified'}
                    color={user?.is_email_verified ? 'success' : 'warning'}
                    size="small"
                  />
                  <Chip
                    icon={user?.is_mobile_verified ? <CheckCircle /> : <Warning />}
                    label={user?.is_mobile_verified ? 'Mobile Verified' : 'Mobile Not Verified'}
                    color={user?.is_mobile_verified ? 'success' : 'warning'}
                    size="small"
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
                borderRadius: '8px',
                border: '1px solid hsl(214 32% 91%)',
                backgroundColor: 'hsl(0 0% 100%)'
              }}
            >
              <CardContent sx={{ p: 6 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      color: 'hsl(222 47% 11%)',
                      fontSize: '1.125rem'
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
                      borderColor: 'hsl(214 32% 91%)',
                      color: 'hsl(222 47% 11%)',
                      textTransform: 'none',
                      '&:hover': {
                        borderColor: 'hsl(225 73% 57%)',
                        backgroundColor: 'hsl(225 73% 57% / 0.1)'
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
                        <Business sx={{ mr: 2, color: 'hsl(225 73% 57%)', width: 20, height: 20 }} />
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'hsl(215 16% 47%)',
                              fontSize: '0.75rem',
                              mb: 0.5
                            }}
                          >
                            Company Name
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              fontWeight: 'bold',
                              color: 'hsl(222 47% 11%)',
                              fontSize: '0.875rem'
                            }}
                          >
                            {company.company_name}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                        <DashboardIcon sx={{ mr: 2, color: 'hsl(225 73% 57%)', width: 20, height: 20 }} />
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'hsl(215 16% 47%)',
                              fontSize: '0.75rem',
                              mb: 0.5
                            }}
                          >
                            Industry
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              fontWeight: 'bold',
                              color: 'hsl(222 47% 11%)',
                              fontSize: '0.875rem'
                            }}
                          >
                            {company.industry}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                        <LocationOn sx={{ mr: 2, color: 'hsl(225 73% 57%)', width: 20, height: 20 }} />
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'hsl(215 16% 47%)',
                              fontSize: '0.75rem',
                              mb: 0.5
                            }}
                          >
                            Address
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              fontWeight: 'bold',
                              color: 'hsl(222 47% 11%)',
                              fontSize: '0.875rem'
                            }}
                          >
                            {company.address}, {company.city}, {company.state} {company.postal_code}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    {company.website && (
                      <Grid item xs={12}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                          <Language sx={{ mr: 2, color: 'hsl(225 73% 57%)', width: 20, height: 20 }} />
                          <Box>
                            <Typography
                              variant="body2"
                              sx={{
                                color: 'hsl(215 16% 47%)',
                                fontSize: '0.75rem',
                                mb: 0.5
                              }}
                            >
                              Website
                            </Typography>
                            <Typography
                              variant="body1"
                              sx={{
                                fontWeight: 'bold',
                                color: 'hsl(225 73% 57%)',
                                cursor: 'pointer',
                                fontSize: '0.875rem',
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

                    {company.description && (
                      <Grid item xs={12}>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'hsl(215 16% 47%)',
                            fontSize: '0.75rem',
                            mb: 1
                          }}
                        >
                          Description
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{
                            color: 'hsl(222 47% 11%)',
                            fontSize: '0.875rem'
                          }}
                        >
                          {company.description}
                        </Typography>
                      </Grid>
                    )}
                  </Grid>
                ) : (
                  <Alert
                    severity="info"
                    sx={{
                      borderRadius: '8px',
                      backgroundColor: 'hsl(225 73% 57% / 0.1)',
                      border: '1px solid hsl(225 73% 57% / 0.2)',
                      '& .MuiAlert-message': {
                        width: '100%'
                      }
                    }}
                  >
                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{
                        color: 'hsl(222 47% 11%)',
                        fontWeight: 'bold',
                        fontSize: '1.125rem'
                      }}
                    >
                      Complete Your Company Registration
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        mb: 2,
                        color: 'hsl(215 16% 47%)',
                        fontSize: '0.875rem'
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
                        backgroundColor: 'hsl(225 73% 57%)',
                        textTransform: 'none',
                        '&:hover': {
                          backgroundColor: 'hsl(225 73% 50%)'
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
