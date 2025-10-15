import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Typography,
  Button,
  Paper,
  Container
} from '@mui/material'
import { CheckCircle, Dashboard, Person } from '@mui/icons-material'

const Success = () => {
  const navigate = useNavigate()

  const handleViewDashboard = () => {
    navigate('/dashboard')
  }

  const handleViewProfile = () => {
    navigate('/update-company-profile')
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
              <Person sx={{ color: 'white', fontSize: 24 }} />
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
                width: '100%',
                bgcolor: '#1976d2',
                height: '100%',
                borderRadius: 1
              }} />
            </Box>
            <Typography variant="body2" sx={{ color: '#1976d2', fontWeight: 600 }}>
              100% Completed
            </Typography>
          </Box>
        </Box>
      </Box>

      <Container maxWidth="md" sx={{ py: 8 }}>
        <Paper sx={{
          p: 6,
          borderRadius: 3,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          {/* Success Icon */}
          <Box sx={{ mb: 4 }}>
            <Box
              sx={{
                width: 80,
                height: 80,
                bgcolor: '#e3f2fd',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2
              }}
            >
              <CheckCircle sx={{ fontSize: 40, color: '#1976d2' }} />
            </Box>
          </Box>

          {/* Success Message */}
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: '#1a1a1a',
              mb: 3,
              fontSize: '2rem'
            }}
          >
            Congratulations, Your profile is 100% complete!
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: '#666',
              mb: 4,
              fontSize: '1rem',
              lineHeight: 1.6,
              maxWidth: '500px',
              mx: 'auto'
            }}
          >
            Donec hendrerit, ante mattis pellentesque eleifend, tortor urna malesuada ante, eget aliquam nulla augue hendrerit ligula. Nunc mauris arcu, mattis sed sem vitae.
          </Typography>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              onClick={handleViewDashboard}
              variant="outlined"
              startIcon={<Dashboard />}
              sx={{
                borderColor: '#e0e0e0',
                color: '#666',
                textTransform: 'none',
                borderRadius: 2,
                px: 4,
                py: 1.5,
                minWidth: 160,
                '&:hover': {
                  borderColor: '#1976d2',
                  backgroundColor: '#f5f5f5'
                }
              }}
            >
              View Dashboard
            </Button>

            <Button
              onClick={handleViewProfile}
              variant="contained"
              startIcon={<Person />}
              sx={{
                backgroundColor: '#1976d2',
                textTransform: 'none',
                borderRadius: 2,
                px: 4,
                py: 1.5,
                minWidth: 160,
                '&:hover': {
                  backgroundColor: '#1565c0'
                }
              }}
            >
              View Profile
            </Button>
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

export default Success





