import React, { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import {
  Container,
  Paper,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Button
} from '@mui/material'
import { CheckCircle, Error } from '@mui/icons-material'
import { verifyEmail } from '../store/slices/authSlice'

const EmailVerification = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [status, setStatus] = useState('verifying') // 'verifying', 'success', 'error'
  const [message, setMessage] = useState('')

  useEffect(() => {
    const token = searchParams.get('token')

    if (!token) {
      setStatus('error')
      setMessage('No verification token provided')
      return
    }

    // Call backend to verify email
    const verifyEmailToken = async () => {
      try {
        const result = await dispatch(verifyEmail(token)).unwrap()

        if (result.success) {
          setStatus('success')
          setMessage('Email verified successfully!')

          // Redirect to dashboard after 3 seconds
          setTimeout(() => {
            navigate('/dashboard')
          }, 3000)
        } else {
          setStatus('error')
          setMessage(result.message || 'Email verification failed')
        }
      } catch (error) {
        setStatus('error')
        setMessage(error.message || 'Email verification failed')
      }
    }

    verifyEmailToken()
  }, [searchParams, dispatch, navigate])

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        {status === 'verifying' && (
          <Box>
            <CircularProgress size={60} sx={{ mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              Verifying Email...
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Please wait while we verify your email address.
            </Typography>
          </Box>
        )}

        {status === 'success' && (
          <Box>
            <CheckCircle sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
            <Typography variant="h5" gutterBottom color="success.main">
              Email Verified!
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              {message}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Redirecting to dashboard...
            </Typography>
          </Box>
        )}

        {status === 'error' && (
          <Box>
            <Error sx={{ fontSize: 60, color: 'error.main', mb: 2 }} />
            <Typography variant="h5" gutterBottom color="error.main">
              Verification Failed
            </Typography>
            <Alert severity="error" sx={{ mb: 3 }}>
              {message}
            </Alert>
            <Button
              variant="contained"
              onClick={() => navigate('/login')}
              sx={{ mr: 2 }}
            >
              Go to Login
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/register')}
            >
              Register Again
            </Button>
          </Box>
        )}
      </Paper>
    </Container>
  )
}

export default EmailVerification






