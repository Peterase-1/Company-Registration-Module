import React from 'react'
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Button,
  Grid
} from '@mui/material'
import { Edit, Business, LocationOn, Language, Phone, Email } from '@mui/icons-material'

const ProfileCard = ({
  user,
  company,
  onEdit,
  isEditable = true
}) => {
  return (
    <Card sx={{ maxWidth: 600, mx: 'auto' }}>
      {/* Company Banner */}
      {company?.banner_url && (
        <CardMedia
          component="img"
          height="200"
          image={company.banner_url}
          alt="Company Banner"
        />
      )}

      <CardContent>
        {/* Company Logo and Name */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          {company?.logo_url && (
            <Box
              component="img"
              src={company.logo_url}
              alt="Company Logo"
              sx={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                objectFit: 'cover',
                mr: 2,
                border: '2px solid #e0e0e0'
              }}
            />
          )}
          <Box>
            <Typography variant="h5" component="h2" gutterBottom>
              {company?.company_name || 'Company Name'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {company?.industry || 'Industry'}
            </Typography>
          </Box>
        </Box>

        {/* Company Details */}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />
              <Typography variant="body2">
                {company?.address}, {company?.city}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />
              <Typography variant="body2">
                {company?.state}, {company?.country} - {company?.postal_code}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6}>
            {company?.website && (
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Language sx={{ mr: 1, color: 'text.secondary' }} />
                <Typography variant="body2" component="a" href={company.website} target="_blank">
                  {company.website}
                </Typography>
              </Box>
            )}
            {company?.founded_date && (
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Business sx={{ mr: 1, color: 'text.secondary' }} />
                <Typography variant="body2">
                  Founded: {new Date(company.founded_date).getFullYear()}
                </Typography>
              </Box>
            )}
          </Grid>
        </Grid>

        {/* User Details */}
        <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
          <Typography variant="h6" gutterBottom>
            Contact Information
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Email sx={{ mr: 1, color: 'text.secondary' }} />
            <Typography variant="body2">{user?.email}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Phone sx={{ mr: 1, color: 'text.secondary' }} />
            <Typography variant="body2">{user?.mobile_no}</Typography>
          </Box>
        </Box>

        {/* Company Description */}
        {company?.description && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="h6" gutterBottom>
              About Company
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {company.description}
            </Typography>
          </Box>
        )}

        {/* Social Links */}
        {company?.social_links && Object.keys(company.social_links).length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="h6" gutterBottom>
              Social Links
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {Object.entries(company.social_links).map(([platform, url]) => (
                <Chip
                  key={platform}
                  label={platform}
                  component="a"
                  href={url}
                  target="_blank"
                  clickable
                  size="small"
                />
              ))}
            </Box>
          </Box>
        )}

        {/* Edit Button */}
        {isEditable && (
          <Box sx={{ mt: 3, textAlign: 'right' }}>
            <Button
              variant="contained"
              startIcon={<Edit />}
              onClick={onEdit}
            >
              Edit Profile
            </Button>
          </Box>
        )}
      </CardContent>
    </Card>
  )
}

export default ProfileCard


