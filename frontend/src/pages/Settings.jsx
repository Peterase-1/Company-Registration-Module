import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Container,
  Typography,
  Box,
  Button,
  Paper
} from '@mui/material'

const Settings = () => {
  const navigate = useNavigate()

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Settings
        </Typography>
        <Button variant="outlined" onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
      </Box>

      <Paper elevation={3} sx={{ padding: 4 }}>
        <Typography variant="h6" gutterBottom>
          Company Profile Settings
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          This is where you can manage your company profile settings.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Features to be implemented:
        </Typography>
        <ul>
          <li>Edit company information</li>
          <li>Upload company logo and banner</li>
          <li>Manage social media links</li>
          <li>Update contact information</li>
        </ul>
      </Paper>
    </Container>
  )
}

export default Settings
