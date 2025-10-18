import React, { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  TextField,
  Alert,
  CircularProgress,
  Link
} from '@mui/material'
import { Close } from '@mui/icons-material'

const VerificationModal = ({
  open,
  onClose,
  onVerify,
  userEmail,
  userMobile,
  loading = false
}) => {
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')

  const handleVerify = () => {
    if (!otp.trim()) {
      setError('Please enter the OTP')
      return
    }

    setError('')
    onVerify(otp)
  }

  const handleClose = () => {
    setOtp('')
    setError('')
    onClose()
  }

  const handleResendOTP = () => {
    // Implement resend OTP logic here
    console.log('Resending OTP...')
  }

  const handleReportIssue = () => {
    // Implement report issue logic here
    console.log('Reporting issue...')
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
        }
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Typography
          component="div"
          sx={{
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#1a1a1a',
            textAlign: 'center'
          }}
        >
          Great Almost done!
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: '#666',
            textAlign: 'center',
            mt: 1
          }}
        >
          Please verify your mobile no
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        {/* Email Verification Alert */}
        <Alert
          severity="success"
          sx={{
            mb: 3,
            backgroundColor: '#e8f5e8',
            border: '1px solid #4caf50',
            color: '#2e7d32',
            borderRadius: 2
          }}
        >
          <Typography variant="body2" sx={{ textAlign: 'center' }}>
            A verification link has been sent to your email. Please check your inbox and verify.
          </Typography>
        </Alert>

        {/* Mobile OTP Alert */}
        <Alert
          severity="info"
          sx={{
            mb: 3,
            backgroundColor: '#fff3e0',
            border: '1px solid #ff9800',
            color: '#e65100',
            borderRadius: 2
          }}
        >
          <Typography variant="body2" sx={{ textAlign: 'center' }}>
            Enter the One Time Password (OTP) which has been sent to ({userMobile || '+91 92222*****442'})
          </Typography>
        </Alert>

        {/* OTP Input */}
        <TextField
          fullWidth
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter Your OTP Here"
          variant="outlined"
          error={!!error}
          helperText={error}
          sx={{
            mb: 3,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              '& fieldset': {
                borderColor: '#e0e0e0'
              },
              '&:hover fieldset': {
                borderColor: '#1976d2'
              },
              '&.Mui-focused fieldset': {
                borderColor: '#1976d2',
                boxShadow: '0 0 0 2px rgba(25, 118, 210, 0.2)'
              }
            }
          }}
        />

        {/* Action Links */}
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
            Didn't receive OTP ?{' '}
            <Link
              onClick={handleResendOTP}
              sx={{
                color: '#1976d2',
                textDecoration: 'none',
                fontWeight: 500,
                cursor: 'pointer',
                '&:hover': {
                  textDecoration: 'underline'
                }
              }}
            >
              Resend OTP
            </Link>
          </Typography>

          <Typography variant="body2" sx={{ color: '#666' }}>
            Having Trouble?{' '}
            <Link
              onClick={handleReportIssue}
              sx={{
                color: '#1976d2',
                textDecoration: 'none',
                fontWeight: 500,
                cursor: 'pointer',
                '&:hover': {
                  textDecoration: 'underline'
                }
              }}
            >
              Report Issue!
            </Link>
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          sx={{
            borderColor: '#e0e0e0',
            color: '#666',
            textTransform: 'none',
            borderRadius: 2,
            px: 3,
            py: 1,
            '&:hover': {
              borderColor: '#1976d2',
              backgroundColor: '#f5f5f5'
            }
          }}
        >
          Close
        </Button>

        <Button
          onClick={handleVerify}
          variant="contained"
          disabled={loading}
          sx={{
            backgroundColor: '#1976d2',
            textTransform: 'none',
            borderRadius: 2,
            px: 3,
            py: 1,
            '&:hover': {
              backgroundColor: '#1565c0'
            }
          }}
        >
          {loading ? <CircularProgress size={20} color="inherit" /> : 'Verify Mobile'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default VerificationModal