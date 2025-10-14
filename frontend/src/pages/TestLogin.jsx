import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress
} from '@mui/material'
import { loginUser } from '../store/slices/authSlice'
import { toast } from 'react-toastify'

const TestLogin = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)
  const [testResults, setTestResults] = useState([])

  const { register, handleSubmit, formState: { errors } } = useForm()

  const addTestResult = (message) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`])
  }

  const onSubmit = async (data) => {
    addTestResult('🚀 Form submission started')
    addTestResult(`📧 Email: ${data.email}`)
    addTestResult(`🔑 Password: ${data.password ? '***' : 'not provided'}`)

    try {
      addTestResult('📤 Dispatching loginUser action')
      const result = await dispatch(loginUser(data)).unwrap()
      addTestResult('✅ Login successful')
      addTestResult(`👤 User: ${result.user?.full_name}`)
      addTestResult(`🎫 Token: ${result.token ? 'Present' : 'Missing'}`)

      toast.success('Login successful!')
      navigate('/dashboard')
    } catch (error) {
      addTestResult(`❌ Login failed: ${error}`)
      toast.error(error || 'Login failed')
    }
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    addTestResult('🛑 Form default submission prevented')
    handleSubmit(onSubmit)(e)
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          🔧 Login Test Page
        </Typography>

        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
          This page helps debug login issues
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleFormSubmit} noValidate>
          <TextField
            fullWidth
            id="email"
            label="Email"
            type="email"
            margin="normal"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^\S+@\S+$/i,
                message: 'Invalid email address'
              }
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters'
              }
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{ mt: 3, mb: 2 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Test Login'}
          </Button>
        </Box>

        {/* Test Results */}
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            🧪 Test Results:
          </Typography>
          <Box sx={{
            maxHeight: 200,
            overflow: 'auto',
            bgcolor: '#f5f5f5',
            p: 2,
            borderRadius: 1,
            fontFamily: 'monospace',
            fontSize: '0.875rem'
          }}>
            {testResults.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                Click "Test Login" to see debug information
              </Typography>
            ) : (
              testResults.map((result, index) => (
                <div key={index}>{result}</div>
              ))
            )}
          </Box>
        </Box>

        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/login')}
            sx={{ mr: 1 }}
          >
            Back to Login
          </Button>
          <Button
            variant="outlined"
            onClick={() => setTestResults([])}
          >
            Clear Results
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}

export default TestLogin



