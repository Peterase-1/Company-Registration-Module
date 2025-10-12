import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  CircularProgress,
  Alert,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  Divider
} from '@mui/material'
import {
  Business,
  ArrowBack,
  Save,
  Upload
} from '@mui/icons-material'
import { toast } from 'react-toastify'
import { updateCompanyProfile, getCompanyProfile } from '../store/slices/companySlice'
import ImageUploader from '../components/ImageUploader'

const steps = [
  'Company Information',
  'Business Details',
  'Contact Information',
  'Social Links',
  'Review & Submit'
]

const UpdateCompanyProfile = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { company, loading, error } = useSelector((state) => state.company)
  const [activeStep, setActiveStep] = useState(0)
  const [logoUrl, setLogoUrl] = useState('')
  const [bannerUrl, setBannerUrl] = useState('')

  // State to store form data across steps
  const [formData, setFormData] = useState({
    company_name: '',
    industry: '',
    description: '',
    founded_date: '',
    website: '',
    address: '',
    social_links: {
      linkedin: '',
      twitter: '',
      facebook: '',
      instagram: ''
    }
  })

  const { control, handleSubmit, formState: { errors }, trigger, setValue, watch, getValues } = useForm({
    defaultValues: {
      company_name: '',
      industry: '',
      description: '',
      founded_date: '',
      website: '',
      address: '',
      social_links: {
        linkedin: '',
        twitter: '',
        facebook: '',
        instagram: ''
      }
    }
  })

  // Load current company data when component mounts
  useEffect(() => {
    console.log('🔄 UpdateCompanyProfile - Loading company data...')
    dispatch(getCompanyProfile())
  }, [dispatch])

  useEffect(() => {
    if (company) {
      console.log('🔄 UpdateCompanyProfile - Company data loaded:', company)

      // Populate formData state
      setFormData({
        company_name: company.company_name || '',
        industry: company.industry || '',
        description: company.description || '',
        founded_date: company.founded_date || '',
        website: company.website || '',
        address: company.address || '',
        social_links: company.social_links || {
          linkedin: '',
          twitter: '',
          facebook: '',
          instagram: ''
        }
      })

      // Populate form with current company data
      setValue('company_name', company.company_name || '')
      setValue('industry', company.industry || '')
      setValue('description', company.description || '')
      setValue('founded_date', company.founded_date || '')
      setValue('website', company.website || '')
      setValue('address', company.address || '')
      setValue('social_links.linkedin', company.social_links?.linkedin || '')
      setValue('social_links.twitter', company.social_links?.twitter || '')
      setValue('social_links.facebook', company.social_links?.facebook || '')
      setValue('social_links.instagram', company.social_links?.instagram || '')

      // Set current images
      setLogoUrl(company.logo_url || '')
      setBannerUrl(company.banner_url || '')
    }
  }, [company, setValue])

  const handleNext = async () => {
    const fieldsToValidate = getFieldsForStep(activeStep)
    const isValid = await trigger(fieldsToValidate)

    if (isValid) {
      // Save current step data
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
      case 0: // Company Info
        return ['company_name', 'industry']
      case 1: // Business Details
        return ['description', 'founded_date', 'website', 'address']
      case 2: // Social Links
        return []
      case 3: // Review
        return []
      default:
        return []
    }
  }

  const onSubmit = async (data) => {
    try {
      // Get current step data and merge with saved form data
      const currentStepData = getValues()
      const finalFormData = {
        ...formData,
        ...currentStepData
      }

      console.log('📝 Updating company profile with data:', finalFormData)

      const updateData = {
        company_name: finalFormData.company_name,
        industry: finalFormData.industry,
        description: finalFormData.description,
        founded_date: finalFormData.founded_date,
        website: finalFormData.website,
        address: finalFormData.address,
        social_links: finalFormData.social_links,
        logo_url: logoUrl,
        banner_url: bannerUrl
      }

      console.log('📤 Update data:', updateData)

      const result = await dispatch(updateCompanyProfile(updateData)).unwrap()

      if (result.success) {
        toast.success('Company profile updated successfully!')
        // The Redux store should be updated by the updateCompanyProfile.fulfilled reducer
        navigate('/dashboard')
      }
    } catch (error) {
      console.error('❌ Update error:', error)
      toast.error(error || 'Update failed')
    }
  }

  const renderStepContent = (step) => {
    switch (step) {
      case 0: // Company Information
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Company Logo & Banner
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <ImageUploader
                    type="logo"
                    currentImageUrl={logoUrl}
                    onUploadSuccess={setLogoUrl}
                    onUploadError={(error) => toast.error(error)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <ImageUploader
                    type="banner"
                    currentImageUrl={bannerUrl}
                    onUploadSuccess={setBannerUrl}
                    onUploadError={(error) => toast.error(error)}
                  />
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Controller
                name="company_name"
                control={control}
                rules={{
                  required: 'Company name is required',
                  minLength: {
                    value: 2,
                    message: 'Company name must be at least 2 characters'
                  }
                }}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Company Name *"
                    error={!!error}
                    helperText={error?.message || 'Enter your company name'}
                    required
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Controller
                name="industry"
                control={control}
                rules={{ required: 'Industry is required' }}
                render={({ field, fieldState: { error } }) => (
                  <FormControl fullWidth error={!!error}>
                    <InputLabel>Industry *</InputLabel>
                    <Select {...field} label="Industry *">
                      <MenuItem value="Technology">Technology</MenuItem>
                      <MenuItem value="Finance">Finance</MenuItem>
                      <MenuItem value="Healthcare">Healthcare</MenuItem>
                      <MenuItem value="Education">Education</MenuItem>
                      <MenuItem value="Manufacturing">Manufacturing</MenuItem>
                      <MenuItem value="Retail">Retail</MenuItem>
                      <MenuItem value="Other">Other</MenuItem>
                    </Select>
                    {error && <FormHelperText>{error.message}</FormHelperText>}
                  </FormControl>
                )}
              />
            </Grid>
          </Grid>
        )

      case 1: // Business Details
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Business Details
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Controller
                name="description"
                control={control}
                rules={{ required: 'Company description is required' }}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Company Description *"
                    multiline
                    rows={4}
                    error={!!error}
                    helperText={error?.message || 'Describe your company'}
                    required
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Controller
                name="founded_date"
                control={control}
                rules={{ required: 'Founded date is required' }}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Founded Date *"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    error={!!error}
                    helperText={error?.message || 'Select your company founding date'}
                    required
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Controller
                name="website"
                control={control}
                rules={{
                  pattern: {
                    value: /^https?:\/\/.+\..+/,
                    message: 'Please enter a valid website URL (e.g., https://example.com)'
                  }
                }}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Website (Optional)"
                    error={!!error}
                    helperText={error?.message || 'Enter your company website'}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Controller
                name="address"
                control={control}
                rules={{ required: 'Address is required' }}
                render={({ field, fieldState: { error } }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Address *"
                    multiline
                    rows={3}
                    error={!!error}
                    helperText={error?.message || 'Enter your company address'}
                    required
                  />
                )}
              />
            </Grid>
          </Grid>
        )

      case 2: // Social Links
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Social Media Links (Optional)
              </Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Controller
                name="social_links.linkedin"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="LinkedIn"
                    placeholder="https://linkedin.com/company/your-company"
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Controller
                name="social_links.twitter"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Twitter"
                    placeholder="https://twitter.com/your-company"
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Controller
                name="social_links.facebook"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Facebook"
                    placeholder="https://facebook.com/your-company"
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Controller
                name="social_links.instagram"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Instagram"
                    placeholder="https://instagram.com/your-company"
                  />
                )}
              />
            </Grid>
          </Grid>
        )

      case 3: // Review
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Review Your Changes
            </Typography>
            <Paper sx={{ p: 2, mb: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">Company Name</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    {formData.company_name}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">Industry</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    {formData.industry}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">Description</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    {formData.description}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">Founded Date</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    {formData.founded_date}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">Website</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    {formData.website || 'Not provided'}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">Address</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    {formData.address}
                  </Typography>
                </Grid>
              </Grid>
            </Paper>
          </Box>
        )

      default:
        return null
    }
  }

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Box display="flex" justifyContent="center" p={4}>
          <CircularProgress />
        </Box>
      </Container>
    )
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    )
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'hsl(0, 0%, 98%)' }}> {/* Page Background */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper
          sx={{
            p: 6, // p-6 (24px)
            borderRadius: '8px', // rounded-lg
            border: '1px solid hsl(214, 32%, 91%)', // Default Border
            backgroundColor: 'hsl(0, 0%, 100%)' // Card Background
          }}
        >
          {/* Header */}
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 6 }}> {/* mb-6 (24px) */}
            <Button
              startIcon={<ArrowBack />}
              onClick={() => navigate('/dashboard')}
              sx={{
                mr: 2, // mr-2 (8px)
                color: 'hsl(215, 16%, 47%)', // Secondary Text (Muted Foreground)
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: 'hsl(210, 17%, 95%)' // Secondary/Muted Background
                }
              }}
            >
              Back to Dashboard
            </Button>
            <Business sx={{ mr: 2, color: 'hsl(225, 73%, 57%)', width: 24, height: 24 }} />
            <Typography
              variant="h3"
              component="h1"
              sx={{
                fontWeight: 'bold', // font-bold (700)
                color: 'hsl(222, 47%, 11%)', // Primary Text
                fontSize: '1.875rem' // text-3xl (30px)
              }}
            >
              Update Company Profile
            </Typography>
          </Box>

          {/* Stepper */}
          <Stepper
            activeStep={activeStep}
            sx={{
              mb: 6, // mb-6 (24px)
              '& .MuiStepLabel-label': {
                color: 'hsl(215, 16%, 47%)', // Secondary Text (Muted Foreground)
                fontSize: '0.875rem' // text-sm
              },
              '& .MuiStepLabel-active': {
                color: 'hsl(225, 73%, 57%)' // Primary Blue
              }
            }}
          >
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* Form Content */}
          <form onSubmit={handleSubmit(onSubmit)}>
            {renderStepContent(activeStep)}

            {/* Navigation Buttons */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 6 }}> {/* mt-6 (24px) */}
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                variant="outlined"
                sx={{
                  borderColor: 'hsl(214, 32%, 91%)', // Default Border
                  color: 'hsl(222, 47%, 11%)', // Primary Text
                  textTransform: 'none',
                  '&:hover': {
                    borderColor: 'hsl(225, 73%, 57%)', // Primary Blue
                    backgroundColor: 'hsl(225, 73%, 57%, 0.1)' // Primary Blue with 10% opacity
                  }
                }}
              >
                Back
              </Button>

              <Box>
                {activeStep === steps.length - 1 ? (
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<Save />}
                    disabled={loading}
                    sx={{
                      height: '48px', // h-12
                      backgroundColor: 'hsl(225, 73%, 57%)', // Primary Blue
                      borderRadius: '6px', // rounded-md
                      textTransform: 'none',
                      fontSize: '1rem', // text-base
                      fontWeight: 500, // font-medium
                      px: 4, // px-4 (16px)
                      '&:hover': {
                        backgroundColor: 'hsl(225, 73%, 52%)' // Hover state (90% opacity)
                      },
                      '&:active': {
                        backgroundColor: 'hsl(225, 73%, 47%)' // Active state
                      },
                      '&:focus': {
                        boxShadow: '0 0 0 2px hsl(225, 73%, 57%, 0.2)' // Focus ring
                      }
                    }}
                  >
                    {loading ? <CircularProgress size={24} /> : 'Update Profile'}
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    onClick={handleNext}
                    sx={{
                      height: '48px', // h-12
                      backgroundColor: 'hsl(225, 73%, 57%)', // Primary Blue
                      borderRadius: '6px', // rounded-md
                      textTransform: 'none',
                      fontSize: '1rem', // text-base
                      fontWeight: 500, // font-medium
                      px: 4, // px-4 (16px)
                      '&:hover': {
                        backgroundColor: 'hsl(225, 73%, 52%)' // Hover state (90% opacity)
                      },
                      '&:active': {
                        backgroundColor: 'hsl(225, 73%, 47%)' // Active state
                      },
                      '&:focus': {
                        boxShadow: '0 0 0 2px hsl(225, 73%, 57%, 0.2)' // Focus ring
                      }
                    }}
                  >
                    Next
                  </Button>
                )}
              </Box>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  )
}

export default UpdateCompanyProfile
