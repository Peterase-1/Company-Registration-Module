import React, { useState } from 'react'
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  TextField,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  LinearProgress,
  IconButton,
  InputAdornment
} from '@mui/material'
import {
  Business,
  Search,
  Public,
  ContactMail,
  ArrowForward,
  ArrowBack,
  CloudUpload,
  Link as LinkIcon,
  Phone,
  Email,
  LocationOn,
  CalendarToday,
  Language
} from '@mui/icons-material'
import { useForm, Controller } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import { useCreateCompanyMutation } from '../api/company'

const steps = [
  { label: 'Company Info', icon: <Search /> },
  { label: 'Founding Info', icon: <Business /> },
  { label: 'Social Media Profile', icon: <Public /> },
  { label: 'Contact', icon: <ContactMail /> }
]

const CompanyRegistration = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [activeStep, setActiveStep] = useState(0)
  const [logoUrl, setLogoUrl] = useState('')
  const [bannerUrl, setBannerUrl] = useState('')
  const [formData, setFormData] = useState({
    company_name: '',
    industry: '',
    description: '',
    founded_date: '',
    website: '',
    address: '',
    city: '',
    state: '',
    country: '',
    postal_code: '',
    social_links: {
      linkedin: '',
      twitter: '',
      facebook: '',
      instagram: ''
    }
  })

  const [createCompany, { isLoading }] = useCreateCompanyMutation()

  const { control, handleSubmit, watch, formState: { errors }, trigger, getValues } = useForm({
    defaultValues: {
      company_name: '',
      address: '',
      city: '',
      state: '',
      country: '',
      postal_code: '',
      website: '',
      industry: '',
      founded_date: '',
      description: '',
      social_links: {
        linkedin: '',
        twitter: '',
        facebook: '',
        instagram: ''
      }
    }
  })

  const handleNext = async () => {
    const fieldsToValidate = getFieldsForStep(activeStep)
    const isStepValid = await trigger(fieldsToValidate)

    if (isStepValid) {
      const currentStepData = watch()
      setFormData(prevData => ({
        ...prevData,
        ...currentStepData
      }))
      setActiveStep((prevStep) => prevStep + 1)
    } else {
      toast.error('Please fill in all required fields before proceeding')
    }
  }

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1)
  }

  const getFieldsForStep = (step) => {
    switch (step) {
      case 0: return ['company_name', 'industry']
      case 1: return ['description', 'founded_date', 'website']
      case 2: return []
      case 3: return ['address', 'city', 'state', 'country', 'postal_code']
      default: return []
    }
  }

  const onSubmit = async (data) => {
    try {
      const currentStepData = getValues()
      const finalFormData = {
        ...formData,
        ...currentStepData
      }

      const companyData = {
        company_name: finalFormData.company_name,
        description: finalFormData.description,
        address: finalFormData.address,
        city: finalFormData.city,
        state: finalFormData.state,
        country: finalFormData.country,
        postal_code: finalFormData.postal_code,
        industry: finalFormData.industry,
        founded_date: finalFormData.founded_date,
        website: finalFormData.website,
        social_links: finalFormData.social_links,
        logo_url: logoUrl || '',
        banner_url: bannerUrl || ''
      }

      const result = await createCompany(companyData).unwrap()

      if (result.success) {
        toast.success('Company registered successfully!')
        navigate('/dashboard')
      }
    } catch (error) {
      console.error('❌ Company registration error:', error)
      toast.error(error.data?.message || 'Registration failed')
    }
  }

  const renderStepContent = (step) => {
    switch (step) {
      case 0: // Company Info
        return (
          <Box>
            {/* Logo & Banner Section */}
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: '#1a1a1a' }}>
              Logo & Banner Image
            </Typography>

            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} md={6}>
                <Paper
                  sx={{
                    p: 3,
                    border: '2px dashed #e0e0e0',
                    borderRadius: 2,
                    textAlign: 'center',
                    cursor: 'pointer',
                    '&:hover': { borderColor: '#1976d2' }
                  }}
                  onClick={() => document.getElementById('logo-upload').click()}
                >
                  <CloudUpload sx={{ fontSize: 40, color: '#666', mb: 1 }} />
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Browse photo or drop here
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    A photo larger than 400 pixels work best. Max photo size 5 MB.
                  </Typography>
                  <input
                    id="logo-upload"
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      if (e.target.files[0]) {
                        const reader = new FileReader()
                        reader.onload = (e) => setLogoUrl(e.target.result)
                        reader.readAsDataURL(e.target.files[0])
                      }
                    }}
                  />
                </Paper>
              </Grid>

              <Grid item xs={12} md={6}>
                <Paper
                  sx={{
                    p: 3,
                    border: '2px dashed #e0e0e0',
                    borderRadius: 2,
                    textAlign: 'center',
                    cursor: 'pointer',
                    '&:hover': { borderColor: '#1976d2' }
                  }}
                  onClick={() => document.getElementById('banner-upload').click()}
                >
                  <CloudUpload sx={{ fontSize: 40, color: '#666', mb: 1 }} />
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Browse photo or drop here
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Banner images optical dimension 1520x400. Supported format JPEG, PNG. Max photo size 5 MB.
                  </Typography>
                  <input
                    id="banner-upload"
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      if (e.target.files[0]) {
                        const reader = new FileReader()
                        reader.onload = (e) => setBannerUrl(e.target.result)
                        reader.readAsDataURL(e.target.files[0])
                      }
                    }}
                  />
                </Paper>
              </Grid>
            </Grid>

            {/* Company Details */}
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Controller
                  name="company_name"
                  control={control}
                  rules={{ required: 'Company name is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Company name"
                      error={!!error}
                      helperText={error?.message}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '& fieldset': { borderColor: '#e0e0e0' },
                          '&:hover fieldset': { borderColor: '#1976d2' },
                          '&.Mui-focused fieldset': { borderColor: '#1976d2' }
                        }
                      }}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12}>
                <Controller
                  name="description"
                  control={control}
                  rules={{ required: 'About us is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="About Us"
                      multiline
                      rows={4}
                      placeholder="Write down about your company here. Let the candidate know who we are..."
                      error={!!error}
                      helperText={error?.message}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '& fieldset': { borderColor: '#e0e0e0' },
                          '&:hover fieldset': { borderColor: '#1976d2' },
                          '&.Mui-focused fieldset': { borderColor: '#1976d2' }
                        }
                      }}
                    />
                  )}
                />
              </Grid>
            </Grid>
          </Box>
        )

      case 1: // Founding Info
        return (
          <Box>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Controller
                  name="industry"
                  control={control}
                  rules={{ required: 'Organization type is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <FormControl fullWidth error={!!error}>
                      <InputLabel>Organization Type</InputLabel>
                      <Select {...field} label="Organization Type">
                        <MenuItem value="Technology">Technology</MenuItem>
                        <MenuItem value="Finance">Finance</MenuItem>
                        <MenuItem value="Healthcare">Healthcare</MenuItem>
                        <MenuItem value="Education">Education</MenuItem>
                        <MenuItem value="Manufacturing">Manufacturing</MenuItem>
                        <MenuItem value="Retail">Retail</MenuItem>
                        <MenuItem value="Other">Other</MenuItem>
                      </Select>
                    </FormControl>
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="industry"
                  control={control}
                  rules={{ required: 'Industry type is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <FormControl fullWidth error={!!error}>
                      <InputLabel>Industry Types</InputLabel>
                      <Select {...field} label="Industry Types">
                        <MenuItem value="Software">Software</MenuItem>
                        <MenuItem value="Banking">Banking</MenuItem>
                        <MenuItem value="Healthcare">Healthcare</MenuItem>
                        <MenuItem value="Education">Education</MenuItem>
                        <MenuItem value="Manufacturing">Manufacturing</MenuItem>
                        <MenuItem value="Retail">Retail</MenuItem>
                        <MenuItem value="Other">Other</MenuItem>
                      </Select>
                    </FormControl>
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="team_size"
                  control={control}
                  render={({ field }) => (
                    <FormControl fullWidth>
                      <InputLabel>Team Size</InputLabel>
                      <Select {...field} label="Team Size">
                        <MenuItem value="1-10">1-10</MenuItem>
                        <MenuItem value="11-50">11-50</MenuItem>
                        <MenuItem value="51-200">51-200</MenuItem>
                        <MenuItem value="201-500">201-500</MenuItem>
                        <MenuItem value="500+">500+</MenuItem>
                      </Select>
                    </FormControl>
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Controller
                  name="founded_date"
                  control={control}
                  rules={{ required: 'Year of establishment is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Year of Establishment"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      error={!!error}
                      helperText={error?.message}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <CalendarToday sx={{ color: '#666' }} />
                          </InputAdornment>
                        )
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '& fieldset': { borderColor: '#e0e0e0' },
                          '&:hover fieldset': { borderColor: '#1976d2' },
                          '&.Mui-focused fieldset': { borderColor: '#1976d2' }
                        }
                      }}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12}>
                <Controller
                  name="website"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Company Website"
                      placeholder="Website url..."
                      error={!!error}
                      helperText={error?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Language sx={{ color: '#666' }} />
                          </InputAdornment>
                        )
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '& fieldset': { borderColor: '#e0e0e0' },
                          '&:hover fieldset': { borderColor: '#1976d2' },
                          '&.Mui-focused fieldset': { borderColor: '#1976d2' }
                        }
                      }}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12}>
                <Controller
                  name="description"
                  control={control}
                  rules={{ required: 'Company vision is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Company Vision"
                      multiline
                      rows={4}
                      placeholder="Tell us about your company vision..."
                      error={!!error}
                      helperText={error?.message}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '& fieldset': { borderColor: '#e0e0e0' },
                          '&:hover fieldset': { borderColor: '#1976d2' },
                          '&.Mui-focused fieldset': { borderColor: '#1976d2' }
                        }
                      }}
                    />
                  )}
                />
              </Grid>
            </Grid>
          </Box>
        )

      case 2: // Social Media Profile
        return (
          <Box>
            <Grid container spacing={3}>
              {[
                { name: 'linkedin', label: 'LinkedIn', icon: 'f' },
                { name: 'twitter', label: 'Twitter', icon: 'T' },
                { name: 'facebook', label: 'Facebook', icon: 'f' },
                { name: 'instagram', label: 'Instagram', icon: 'I' }
              ].map((social, index) => (
                <Grid item xs={12} key={social.name}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <FormControl sx={{ minWidth: 120 }}>
                      <Select
                        value={social.name}
                        displayEmpty
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '& fieldset': { borderColor: '#e0e0e0' }
                          }
                        }}
                      >
                        <MenuItem value={social.name}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography sx={{ fontWeight: 'bold' }}>{social.icon}</Typography>
                            <Typography>{social.label}</Typography>
                          </Box>
                        </MenuItem>
                      </Select>
                    </FormControl>

                    <Controller
                      name={`social_links.${social.name}`}
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          placeholder="Profile link/url..."
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              '& fieldset': { borderColor: '#e0e0e0' },
                              '&:hover fieldset': { borderColor: '#1976d2' },
                              '&.Mui-focused fieldset': { borderColor: '#1976d2' }
                            }
                          }}
                        />
                      )}
                    />

                    <IconButton sx={{ color: '#666' }}>
                      <Typography sx={{ fontSize: '1.2rem' }}>×</Typography>
                    </IconButton>
                  </Box>
                </Grid>
              ))}

              <Grid item xs={12}>
                <Button
                  variant="outlined"
                  startIcon={<Typography>+</Typography>}
                  sx={{
                    borderColor: '#e0e0e0',
                    color: '#666',
                    textTransform: 'none',
                    borderRadius: 2,
                    '&:hover': {
                      borderColor: '#1976d2',
                      backgroundColor: '#f5f5f5'
                    }
                  }}
                >
                  Add New Social Link
                </Button>
              </Grid>
            </Grid>
          </Box>
        )

      case 3: // Contact
        return (
          <Box>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Controller
                  name="address"
                  control={control}
                  rules={{ required: 'Map location is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Map Location"
                      error={!!error}
                      helperText={error?.message}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '& fieldset': { borderColor: '#e0e0e0' },
                          '&:hover fieldset': { borderColor: '#1976d2' },
                          '&.Mui-focused fieldset': { borderColor: '#1976d2' }
                        }
                      }}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <FormControl sx={{ minWidth: 120 }}>
                    <Select
                      value="+880"
                      displayEmpty
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '& fieldset': { borderColor: '#e0e0e0' }
                        }
                      }}
                    >
                      <MenuItem value="+880">🇧🇩 +880</MenuItem>
                      <MenuItem value="+1">🇺🇸 +1</MenuItem>
                      <MenuItem value="+44">🇬🇧 +44</MenuItem>
                    </Select>
                  </FormControl>

                  <Controller
                    name="phone"
                    control={control}
                    rules={{ required: 'Phone is required' }}
                    render={({ field, fieldState: { error } }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Phone"
                        placeholder="Phone number.."
                        error={!!error}
                        helperText={error?.message}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '& fieldset': { borderColor: '#e0e0e0' },
                            '&:hover fieldset': { borderColor: '#1976d2' },
                            '&.Mui-focused fieldset': { borderColor: '#1976d2' }
                          }
                        }}
                      />
                    )}
                  />
                </Box>
              </Grid>

              <Grid item xs={12}>
                <Controller
                  name="email"
                  control={control}
                  rules={{ required: 'Email is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Email"
                      placeholder="Email address"
                      error={!!error}
                      helperText={error?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email sx={{ color: '#666' }} />
                          </InputAdornment>
                        )
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '& fieldset': { borderColor: '#e0e0e0' },
                          '&:hover fieldset': { borderColor: '#1976d2' },
                          '&.Mui-focused fieldset': { borderColor: '#1976d2' }
                        }
                      }}
                    />
                  )}
                />
              </Grid>
            </Grid>
          </Box>
        )

      default:
        return null
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fa' }}>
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
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
              Jobpilot
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" sx={{ color: '#666' }}>
              Setup Progress
            </Typography>
            <Box sx={{ width: 200, bgcolor: '#f0f0f0', borderRadius: 1, height: 8 }}>
              <Box sx={{
                width: `${((activeStep + 1) / steps.length) * 100}%`,
                bgcolor: '#1976d2',
                height: '100%',
                borderRadius: 1,
                transition: 'width 0.3s ease'
              }} />
            </Box>
            <Typography variant="body2" sx={{ color: '#1976d2', fontWeight: 600 }}>
              {Math.round(((activeStep + 1) / steps.length) * 100)}% Completed
            </Typography>
          </Box>
        </Box>
      </Box>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper sx={{ p: 4, borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
          {/* Step Navigation */}
          <Box sx={{ mb: 4 }}>
            <Stepper activeStep={activeStep} alternativeLabel>
              {steps.map((step, index) => (
                <Step key={step.label}>
                  <StepLabel
                    icon={step.icon}
                    sx={{
                      '& .MuiStepLabel-label': {
                        color: index === activeStep ? '#1976d2' : '#666',
                        fontWeight: index === activeStep ? 600 : 400
                      },
                      '& .MuiStepIcon-root': {
                        color: index === activeStep ? '#1976d2' : '#e0e0e0'
                      }
                    }}
                  >
                    {step.label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>

          {/* Form Content */}
          <Box sx={{ mb: 4 }}>
            {renderStepContent(activeStep)}
          </Box>

          {/* Navigation Buttons */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              onClick={handleBack}
              disabled={activeStep === 0}
              startIcon={<ArrowBack />}
              sx={{
                color: '#666',
                textTransform: 'none',
                '&:hover': { backgroundColor: '#f5f5f5' }
              }}
            >
              Previous
            </Button>

            {activeStep === steps.length - 1 ? (
              <Button
                onClick={handleSubmit(onSubmit)}
                variant="contained"
                endIcon={<ArrowForward />}
                disabled={isLoading}
                sx={{
                  bgcolor: '#1976d2',
                  textTransform: 'none',
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  '&:hover': { bgcolor: '#1565c0' }
                }}
              >
                {isLoading ? 'Finishing...' : 'Finish Editing'}
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                variant="contained"
                endIcon={<ArrowForward />}
                sx={{
                  bgcolor: '#1976d2',
                  textTransform: 'none',
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  '&:hover': { bgcolor: '#1565c0' }
                }}
              >
                Save & Next
              </Button>
            )}
          </Box>
        </Paper>
      </Container>

      {/* Footer */}
      <Box sx={{ textAlign: 'center', py: 3, color: '#666' }}>
        <Typography variant="body2">
          © 2021 Jobpilot - Job Board. All rights Reserved
        </Typography>
      </Box>
    </Box>
  )
}

export default CompanyRegistration