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
  Language,
  Add,
  Close,
  Map,
  PhoneIphone
} from '@mui/icons-material'
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaPinterest,
  FaReddit,
  FaGithub,
  FaUser,
  FaBuilding,
  FaGlobe,
  FaAt,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaCalendarAlt,
  FaLanguage,
  FaPlus,
  FaTimes,
  FaCloudUploadAlt,
  FaLink,
  FaArrowRight,
  FaArrowLeft
} from 'react-icons/fa'
import { useForm, Controller } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import toast from 'react-hot-toast'
import { useCreateCompanyMutation } from '../api/company'
import ImageUploader from '../components/ImageUploader'
import RichTextEditor from '../components/RichTextEditor'
import { getValidationRules, getPlaceholder, getHelperText } from '../utils/validation'
import { countryCodes } from '../utils/countryCodes'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'

const steps = [
  { label: 'Company Info', icon: <FaUser /> },
  { label: 'Founding Info', icon: <FaBuilding /> },
  { label: 'Social Media Profile', icon: <FaGlobe /> },
  { label: 'Contact', icon: <FaAt /> }
]

const socialMediaPlatforms = [
  { value: 'facebook', label: 'Facebook', icon: <FaFacebook />, color: '#1976d2' },
  { value: 'twitter', label: 'Twitter', icon: <FaTwitter />, color: '#1976d2' },
  { value: 'instagram', label: 'Instagram', icon: <FaInstagram />, color: '#1976d2' },
  { value: 'youtube', label: 'YouTube', icon: <FaYoutube />, color: '#1976d2' },
  { value: 'linkedin', label: 'LinkedIn', icon: <FaLinkedin />, color: '#1976d2' },
  { value: 'pinterest', label: 'Pinterest', icon: <FaPinterest />, color: '#1976d2' },
  { value: 'reddit', label: 'Reddit', icon: <FaReddit />, color: '#1976d2' },
  { value: 'github', label: 'GitHub', icon: <FaGithub />, color: '#1976d2' }
]


const CompanyRegistration = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [activeStep, setActiveStep] = useState(0)
  const [logoUrl, setLogoUrl] = useState('')
  const [bannerUrl, setBannerUrl] = useState('')
  const [socialLinks, setSocialLinks] = useState([
    { id: 1, platform: 'facebook', url: '' },
    { id: 2, platform: 'twitter', url: '' },
    { id: 3, platform: 'instagram', url: '' },
    { id: 4, platform: 'youtube', url: '' }
  ])
  const [formData, setFormData] = useState({
    company_name: '',
    industry: '',
    organization_type: '',
    team_size: '',
    company_vision: '',
    description: '',
    founded_date: '',
    website: '',
    address: '',
    city: '',
    state: '',
    country: '',
    postal_code: '',
    map_location: '',
    phone_number: '',
    email: '',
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
      organization_type: '',
      team_size: '',
      company_vision: '',
      founded_date: '',
      description: '',
      map_location: '',
      phone_number: '',
      email: '',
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

  const addSocialLink = () => {
    const newId = Math.max(...socialLinks.map(link => link.id)) + 1
    setSocialLinks([...socialLinks, { id: newId, platform: 'facebook', url: '' }])
  }

  const removeSocialLink = (id) => {
    setSocialLinks(socialLinks.filter(link => link.id !== id))
  }

  const updateSocialLink = (id, field, value) => {
    setSocialLinks(socialLinks.map(link =>
      link.id === id ? { ...link, [field]: value } : link
    ))
  }

  const getFieldsForStep = (step) => {
    switch (step) {
      case 0: return ['company_name', 'description']
      case 1: return ['organization_type', 'industry', 'team_size', 'founded_date', 'website', 'company_vision']
      case 2: return []
      case 3: return ['address', 'city', 'state', 'country', 'postal_code', 'map_location', 'phone_number', 'email']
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
        organization_type: finalFormData.organization_type,
        team_size: finalFormData.team_size,
        company_vision: finalFormData.company_vision,
        founded_date: finalFormData.founded_date,
        website: finalFormData.website,
        social_links: socialLinks.reduce((acc, link) => {
          if (link.url.trim()) {
            acc[link.platform] = link.url
          } else {
            // Add placeholder if no URL provided
            acc[link.platform] = `https://${link.platform}.com/your-company`
          }
          return acc
        }, {}),
        map_location: finalFormData.map_location,
        phone_number: finalFormData.phone_number,
        email: finalFormData.email,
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
                <ImageUploader
                  type="logo"
                  currentImageUrl={logoUrl}
                  onUploadSuccess={(url) => {
                    console.log('✅ Logo upload successful:', url)
                    setLogoUrl(url)
                  }}
                  onUploadError={(error) => {
                    console.error('❌ Logo upload failed:', error)
                    toast.error(`Logo upload failed: ${error}`)
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <ImageUploader
                  type="banner"
                  currentImageUrl={bannerUrl}
                  onUploadSuccess={(url) => {
                    console.log('✅ Banner upload successful:', url)
                    setBannerUrl(url)
                  }}
                  onUploadError={(error) => {
                    console.error('❌ Banner upload failed:', error)
                    toast.error(`Banner upload failed: ${error}`)
                  }}
                />
              </Grid>
            </Grid>

            {/* Company Details */}
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Controller
                  name="company_name"
                  control={control}
                  rules={getValidationRules('company_name', true)}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        Company name
                      </Typography>
                      <TextField
                        {...field}
                        fullWidth
                        placeholder={getPlaceholder('company_name')}
                        error={!!error}
                        helperText={error?.message || getHelperText('company_name', true)}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            '& fieldset': {
                              borderColor: error ? '#d32f2f' : '#e0e0e0',
                              borderWidth: '1px'
                            },
                            '&:hover fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            }
                          },
                          '& .MuiInputBase-input': {
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            padding: '12px 16px'
                          }
                        }}
                      />
                    </Box>
                  )}
                />
              </Grid>

              <Grid item xs={12}>
                <Controller
                  name="description"
                  control={control}
                  rules={getValidationRules('description', true)}
                  render={({ field, fieldState: { error } }) => (
                    <RichTextEditor
                      value={field.value}
                      onChange={field.onChange}
                      label="About Us"
                      placeholder="Write down about your company here. Let the candidate know who we are..."
                      error={!!error}
                      helperText={error?.message || getHelperText('description', true)}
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
              {/* Row 1 - Three Columns */}
              <Grid item xs={12} md={4}>
                <Controller
                  name="organization_type"
                  control={control}
                  rules={{ required: 'Organization type is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        Organization Type
                      </Typography>
                      <FormControl fullWidth error={!!error}>
                        <Select
                          {...field}
                          displayEmpty
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '8px',
                              '& fieldset': {
                                borderColor: error ? '#d32f2f' : '#e0e0e0',
                                borderWidth: '1px'
                              },
                              '&:hover fieldset': {
                                borderColor: error ? '#d32f2f' : '#1976d2',
                                borderWidth: '1px'
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: error ? '#d32f2f' : '#1976d2',
                                borderWidth: '1px'
                              }
                            },
                            '& .MuiSelect-select': {
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '0.875rem',
                              padding: '12px 16px'
                            }
                          }}
                        >
                          <MenuItem value="" disabled>
                            <em>Select...</em>
                          </MenuItem>
                          <MenuItem value="Corporation">Corporation</MenuItem>
                          <MenuItem value="LLC">LLC</MenuItem>
                          <MenuItem value="Partnership">Partnership</MenuItem>
                          <MenuItem value="Sole Proprietorship">Sole Proprietorship</MenuItem>
                          <MenuItem value="Non-Profit">Non-Profit</MenuItem>
                          <MenuItem value="Government">Government</MenuItem>
                          <MenuItem value="Other">Other</MenuItem>
                        </Select>
                        {error && <FormHelperText>{error.message}</FormHelperText>}
                      </FormControl>
                    </Box>
                  )}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <Controller
                  name="industry"
                  control={control}
                  rules={{ required: 'Industry type is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        Industry Types
                      </Typography>
                      <FormControl fullWidth error={!!error}>
                        <Select
                          {...field}
                          displayEmpty
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '8px',
                              '& fieldset': {
                                borderColor: error ? '#d32f2f' : '#e0e0e0',
                                borderWidth: '1px'
                              },
                              '&:hover fieldset': {
                                borderColor: error ? '#d32f2f' : '#1976d2',
                                borderWidth: '1px'
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: error ? '#d32f2f' : '#1976d2',
                                borderWidth: '1px'
                              }
                            },
                            '& .MuiSelect-select': {
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '0.875rem',
                              padding: '12px 16px'
                            }
                          }}
                        >
                          <MenuItem value="" disabled>
                            <em>Select...</em>
                          </MenuItem>
                          <MenuItem value="Technology">Technology</MenuItem>
                          <MenuItem value="Healthcare">Healthcare</MenuItem>
                          <MenuItem value="Finance">Finance</MenuItem>
                          <MenuItem value="Education">Education</MenuItem>
                          <MenuItem value="Manufacturing">Manufacturing</MenuItem>
                          <MenuItem value="Retail">Retail</MenuItem>
                          <MenuItem value="Consulting">Consulting</MenuItem>
                          <MenuItem value="Other">Other</MenuItem>
                        </Select>
                        {error && <FormHelperText>{error.message}</FormHelperText>}
                      </FormControl>
                    </Box>
                  )}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <Controller
                  name="team_size"
                  control={control}
                  rules={{ required: 'Team size is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        Team Size
                      </Typography>
                      <FormControl fullWidth error={!!error}>
                        <Select
                          {...field}
                          displayEmpty
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '8px',
                              '& fieldset': {
                                borderColor: error ? '#d32f2f' : '#e0e0e0',
                                borderWidth: '1px'
                              },
                              '&:hover fieldset': {
                                borderColor: error ? '#d32f2f' : '#1976d2',
                                borderWidth: '1px'
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: error ? '#d32f2f' : '#1976d2',
                                borderWidth: '1px'
                              }
                            },
                            '& .MuiSelect-select': {
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '0.875rem',
                              padding: '12px 16px'
                            }
                          }}
                        >
                          <MenuItem value="" disabled>
                            <em>Select...</em>
                          </MenuItem>
                          <MenuItem value="1-10">1-10 employees</MenuItem>
                          <MenuItem value="11-50">11-50 employees</MenuItem>
                          <MenuItem value="51-200">51-200 employees</MenuItem>
                          <MenuItem value="201-500">201-500 employees</MenuItem>
                          <MenuItem value="501-1000">501-1000 employees</MenuItem>
                          <MenuItem value="1000+">1000+ employees</MenuItem>
                        </Select>
                        {error && <FormHelperText>{error.message}</FormHelperText>}
                      </FormControl>
                    </Box>
                  )}
                />
              </Grid>

              {/* Row 2 - Two Columns */}
              <Grid item xs={12} md={6}>
                <Controller
                  name="founded_date"
                  control={control}
                  rules={{ required: 'Year of establishment is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        Year of Establishment
                      </Typography>
                      <TextField
                        {...field}
                        fullWidth
                        type="date"
                        placeholder="dd/mm/yyyy"
                        error={!!error}
                        helperText={error?.message}
                        InputLabelProps={{ shrink: true }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <CalendarToday sx={{ color: '#666' }} />
                            </InputAdornment>
                          )
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            '& fieldset': {
                              borderColor: error ? '#d32f2f' : '#e0e0e0',
                              borderWidth: '1px'
                            },
                            '&:hover fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            }
                          },
                          '& .MuiInputBase-input': {
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            padding: '12px 16px'
                          }
                        }}
                      />
                    </Box>
                  )}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Controller
                  name="website"
                  control={control}
                  rules={getValidationRules('website', false)}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        Company Website
                      </Typography>
                      <TextField
                        {...field}
                        fullWidth
                        placeholder="Website url..."
                        error={!!error}
                        helperText={error?.message || getHelperText('website', false)}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Language sx={{ color: '#1976d2' }} />
                            </InputAdornment>
                          )
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            '& fieldset': {
                              borderColor: error ? '#d32f2f' : '#e0e0e0',
                              borderWidth: '1px'
                            },
                            '&:hover fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            }
                          },
                          '& .MuiInputBase-input': {
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            padding: '12px 16px'
                          }
                        }}
                      />
                    </Box>
                  )}
                />
              </Grid>

              {/* Row 3 - Single Column */}
              <Grid item xs={12}>
                <Controller
                  name="company_vision"
                  control={control}
                  rules={{ required: 'Company vision is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <RichTextEditor
                      value={field.value}
                      onChange={field.onChange}
                      label="Company Vision"
                      placeholder="Tell us about your company vision..."
                      error={!!error}
                      helperText={error?.message || 'Required. Describe your company vision and goals.'}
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
              {socialLinks.map((link, index) => {
                const platform = socialMediaPlatforms.find(p => p.value === link.platform)
                return (
                  <Grid item xs={12} key={link.id}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          minWidth: '100px',
                          fontWeight: 500,
                          color: '#666',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        Social Link {index + 1}
                      </Typography>

                      <FormControl sx={{ minWidth: 140 }}>
                        <Select
                          value={link.platform}
                          onChange={(e) => updateSocialLink(link.id, 'platform', e.target.value)}
                          displayEmpty
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '8px',
                              '& fieldset': {
                                borderColor: '#e0e0e0',
                                borderWidth: '1px'
                              },
                              '&:hover fieldset': {
                                borderColor: '#1976d2',
                                borderWidth: '1px'
                              },
                              '&.Mui-focused fieldset': {
                                borderColor: '#1976d2',
                                borderWidth: '1px'
                              }
                            },
                            '& .MuiSelect-select': {
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '0.875rem',
                              padding: '12px 16px'
                            }
                          }}
                        >
                          {socialMediaPlatforms.map((platform) => (
                            <MenuItem key={platform.value} value={platform.value}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Box sx={{
                                  color: platform.color,
                                  display: 'flex',
                                  alignItems: 'center',
                                  '& svg': {
                                    fontSize: '20px'
                                  }
                                }}>
                                  {platform.icon}
                                </Box>
                                <Typography sx={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem' }}>
                                  {platform.label}
                                </Typography>
                              </Box>
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>

                      <TextField
                        fullWidth
                        placeholder={`https://${link.platform}.com/your-company`}
                        value={link.url}
                        onChange={(e) => updateSocialLink(link.id, 'url', e.target.value)}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            '& fieldset': {
                              borderColor: '#e0e0e0',
                              borderWidth: '1px'
                            },
                            '&:hover fieldset': {
                              borderColor: '#1976d2',
                              borderWidth: '1px'
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#1976d2',
                              borderWidth: '1px'
                            }
                          },
                          '& .MuiInputBase-input': {
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            padding: '12px 16px'
                          }
                        }}
                      />

                      <IconButton
                        onClick={() => removeSocialLink(link.id)}
                        sx={{
                          color: '#666',
                          '&:hover': {
                            backgroundColor: '#f5f5f5',
                            color: '#d32f2f'
                          }
                        }}
                      >
                        <Close />
                      </IconButton>
                    </Box>
                  </Grid>
                )
              })}

              <Grid item xs={12}>
                <Button
                  variant="outlined"
                  startIcon={<Add />}
                  onClick={addSocialLink}
                  sx={{
                    borderColor: '#e0e0e0',
                    color: '#666',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 500,
                    textTransform: 'none',
                    borderRadius: '8px',
                    px: 3,
                    py: 1.5,
                    '&:hover': {
                      borderColor: '#1976d2',
                      backgroundColor: '#f5f5f5',
                      color: '#1976d2'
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
              {/* Address */}
              <Grid item xs={12}>
                <Controller
                  name="address"
                  control={control}
                  rules={getValidationRules('address', true)}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        Address
                      </Typography>
                      <TextField
                        {...field}
                        fullWidth
                        placeholder={getPlaceholder('address')}
                        error={!!error}
                        helperText={error?.message || getHelperText('address', true)}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <FaMapMarkerAlt style={{ color: '#666' }} />
                            </InputAdornment>
                          )
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            '& fieldset': {
                              borderColor: error ? '#d32f2f' : '#e0e0e0',
                              borderWidth: '1px'
                            },
                            '&:hover fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            }
                          },
                          '& .MuiInputBase-input': {
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            padding: '12px 16px'
                          }
                        }}
                      />
                    </Box>
                  )}
                />
              </Grid>

              {/* City, State, Country Row */}
              <Grid item xs={12} md={4}>
                <Controller
                  name="city"
                  control={control}
                  rules={getValidationRules('city', true)}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        City
                      </Typography>
                      <TextField
                        {...field}
                        fullWidth
                        placeholder={getPlaceholder('city')}
                        error={!!error}
                        helperText={error?.message || getHelperText('city', true)}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            '& fieldset': {
                              borderColor: error ? '#d32f2f' : '#e0e0e0',
                              borderWidth: '1px'
                            },
                            '&:hover fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            }
                          },
                          '& .MuiInputBase-input': {
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            padding: '12px 16px'
                          }
                        }}
                      />
                    </Box>
                  )}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <Controller
                  name="state"
                  control={control}
                  rules={getValidationRules('state', true)}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        State
                      </Typography>
                      <TextField
                        {...field}
                        fullWidth
                        placeholder={getPlaceholder('state')}
                        error={!!error}
                        helperText={error?.message || getHelperText('state', true)}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            '& fieldset': {
                              borderColor: error ? '#d32f2f' : '#e0e0e0',
                              borderWidth: '1px'
                            },
                            '&:hover fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            }
                          },
                          '& .MuiInputBase-input': {
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            padding: '12px 16px'
                          }
                        }}
                      />
                    </Box>
                  )}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <Controller
                  name="country"
                  control={control}
                  rules={getValidationRules('country', true)}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        Country
                      </Typography>
                      <TextField
                        {...field}
                        fullWidth
                        placeholder={getPlaceholder('country')}
                        error={!!error}
                        helperText={error?.message || getHelperText('country', true)}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            '& fieldset': {
                              borderColor: error ? '#d32f2f' : '#e0e0e0',
                              borderWidth: '1px'
                            },
                            '&:hover fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            }
                          },
                          '& .MuiInputBase-input': {
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            padding: '12px 16px'
                          }
                        }}
                      />
                    </Box>
                  )}
                />
              </Grid>

              {/* Postal Code */}
              <Grid item xs={12} md={6}>
                <Controller
                  name="postal_code"
                  control={control}
                  rules={getValidationRules('postal_code', true)}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        Postal Code
                      </Typography>
                      <TextField
                        {...field}
                        fullWidth
                        placeholder={getPlaceholder('postal_code')}
                        error={!!error}
                        helperText={error?.message || getHelperText('postal_code', true)}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            '& fieldset': {
                              borderColor: error ? '#d32f2f' : '#e0e0e0',
                              borderWidth: '1px'
                            },
                            '&:hover fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            }
                          },
                          '& .MuiInputBase-input': {
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            padding: '12px 16px'
                          }
                        }}
                      />
                    </Box>
                  )}
                />
              </Grid>

              {/* Map Location */}
              <Grid item xs={12}>
                <Controller
                  name="map_location"
                  control={control}
                  rules={{ required: 'Map location is required' }}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        Map Location
                      </Typography>
                      <TextField
                        {...field}
                        fullWidth
                        placeholder="Enter map location or address..."
                        error={!!error}
                        helperText={error?.message}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <FaMapMarkerAlt style={{ color: '#666' }} />
                            </InputAdornment>
                          )
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            '& fieldset': {
                              borderColor: error ? '#d32f2f' : '#e0e0e0',
                              borderWidth: '1px'
                            },
                            '&:hover fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            }
                          },
                          '& .MuiInputBase-input': {
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            padding: '12px 16px'
                          }
                        }}
                      />
                    </Box>
                  )}
                />
              </Grid>

              {/* Phone Number with Country Code */}
              <Grid item xs={12}>
                <Typography
                  variant="body1"
                  sx={{
                    mb: 1,
                    fontWeight: 500,
                    color: '#1a1a1a',
                    fontSize: '0.875rem',
                    fontFamily: 'Inter, sans-serif'
                  }}
                >
                  Phone
                </Typography>
                <Controller
                  name="phone_number"
                  control={control}
                  rules={getValidationRules('phone_number', true)}
                  render={({ field, fieldState: { error } }) => (
                    <PhoneInput
                      country={'bd'}
                      value={field.value || ''}
                      onChange={(value) => {
                        field.onChange(value)
                      }}
                      inputStyle={{
                        width: '100%',
                        height: '48px',
                        borderRadius: '8px',
                        border: error ? '1px solid #d32f2f' : '1px solid #e0e0e0',
                        fontSize: '16px',
                        fontFamily: 'Inter, sans-serif',
                        paddingLeft: '48px'
                      }}
                      buttonStyle={{
                        borderRadius: '8px 0 0 8px',
                        border: error ? '1px solid #d32f2f' : '1px solid #e0e0e0',
                        borderRight: 'none',
                        backgroundColor: '#f5f5f5'
                      }}
                      containerStyle={{
                        width: '100%'
                      }}
                    />
                  )}
                />
                {errors.phone_number && (
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#d32f2f',
                      fontSize: '0.75rem',
                      mt: 0.5,
                      display: 'block'
                    }}
                  >
                    {errors.phone_number?.message}
                  </Typography>
                )}
              </Grid>

              {/* Email */}
              <Grid item xs={12}>
                <Controller
                  name="email"
                  control={control}
                  rules={getValidationRules('email', true)}
                  render={({ field, fieldState: { error } }) => (
                    <Box>
                      <Typography
                        variant="body1"
                        sx={{
                          mb: 1,
                          fontWeight: 500,
                          color: '#1a1a1a',
                          fontSize: '0.875rem',
                          fontFamily: 'Inter, sans-serif'
                        }}
                      >
                        Email
                      </Typography>
                      <TextField
                        {...field}
                        fullWidth
                        placeholder="Email address"
                        error={!!error}
                        helperText={error?.message}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <FaEnvelope style={{ color: '#666' }} />
                            </InputAdornment>
                          )
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                            '& fieldset': {
                              borderColor: error ? '#d32f2f' : '#e0e0e0',
                              borderWidth: '1px'
                            },
                            '&:hover fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: error ? '#d32f2f' : '#1976d2',
                              borderWidth: '1px'
                            }
                          },
                          '& .MuiInputBase-input': {
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.875rem',
                            padding: '12px 16px'
                          }
                        }}
                      />
                    </Box>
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
          {/* Custom Navigation Tabs */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{
              display: 'flex',
              borderBottom: '1px solid #e0e0e0',
              position: 'relative'
            }}>
              {steps.map((step, index) => (
                <Box
                  key={index}
                  onClick={() => setActiveStep(index)}
                  sx={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    py: 1.5,
                    px: 2,
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'all 0.3s ease',
                    borderRadius: '8px 8px 0 0',
                    border: '1px solid transparent',
                    borderBottom: 'none',
                    margin: '0 2px',
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.08)',
                      borderColor: 'rgba(25, 118, 210, 0.2)'
                    }
                  }}
                >
                  <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    color: activeStep === index ? '#1976d2' : '#333',
                    fontWeight: activeStep === index ? 700 : 600,
                    fontSize: '0.875rem',
                    transition: 'all 0.3s ease',
                    textTransform: 'none',
                    letterSpacing: '0.02em'
                  }}>
                    <Box sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 22,
                      height: 22,
                      color: activeStep === index ? '#1976d2' : '#333',
                      transition: 'all 0.3s ease',
                      '& svg': {
                        fontSize: '18px'
                      }
                    }}>
                      {step.icon}
                    </Box>
                    {step.label}
                  </Box>

                  {/* Active underline */}
                  {activeStep === index && (
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 3,
                        backgroundColor: '#1976d2',
                        borderRadius: '3px 3px 0 0'
                      }}
                    />
                  )}
                </Box>
              ))}
            </Box>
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
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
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
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 500,
                  textTransform: 'none',
                  px: 4,
                  py: 1.5,
                  borderRadius: '8px',
                  '&:hover': { bgcolor: '#1565c0' }
                }}
              >
                {isLoading ? 'Finishing...' : 'Save & Next'}
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                variant="contained"
                endIcon={<ArrowForward />}
                sx={{
                  bgcolor: '#1976d2',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 500,
                  textTransform: 'none',
                  px: 4,
                  py: 1.5,
                  borderRadius: '8px',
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