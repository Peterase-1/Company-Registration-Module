import React, { useState, useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  CircularProgress,
  IconButton
} from '@mui/material'
import { Close as CloseIcon, Phone as PhoneIcon } from '@mui/icons-material'
import { useDispatch, useSelector } from 'react-redux'
import { sendMobileOTP, verifyFirebaseOTP } from '../store/slices/authSlice'

const PhoneVerificationModal = ({ open, onClose, phoneNumber, onSuccess }) => {
  const dispatch = useDispatch()
  const { loading, error } = useSelector((state) => state.auth)

  // Debug logging
  console.log('📱 PhoneVerificationModal props:', { open, phoneNumber, onClose: !!onClose, onSuccess: !!onSuccess })

  const [otp, setOtp] = useState('')
  const [step, setStep] = useState('verify') // 'send' or 'verify' - start with verify for mock OTP
  const [countdown, setCountdown] = useState(0)
  const [otpSent, setOtpSent] = useState(true) // Start as sent for mock OTP

  // Initialize reCAPTCHA when modal opens
  useEffect(() => {
    if (open) {
      // Initialize reCAPTCHA with a small delay to ensure DOM is ready
      const initRecaptcha = async () => {
        try {
          // Wait for DOM to be ready
          await new Promise(resolve => setTimeout(resolve, 100))

          // Check if reCAPTCHA container exists
          const container = document.getElementById('recaptcha-container')
          if (!container) {
            console.warn('⚠️ reCAPTCHA container not found')
            return
          }

          const { firebaseAuth } = await import('../services/firebaseAuth')
          const success = firebaseAuth.phoneAuth.initRecaptcha('recaptcha-container')
          if (success) {
            console.log('✅ reCAPTCHA initialized')
          }
        } catch (error) {
          console.error('❌ Failed to initialize reCAPTCHA:', error)
          // Don't throw error, just log it - phone verification can work without reCAPTCHA
        }
      }
      initRecaptcha()
    }
  }, [open])

  // Auto-send OTP when modal opens (for mock OTP, we start in verify step)
  useEffect(() => {
    if (open) {
      console.log('📱 Mock OTP ready: 123456')
    }
  }, [open])

  // Countdown timer
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleSendOTP = async () => {
    try {
      // Mock OTP sending for development
      console.log('📱 Mock OTP sent to:', phoneNumber)
      console.log('🔑 Mock OTP: 123456')

      setOtpSent(true)
      setStep('verify')
      setCountdown(60) // 60 seconds countdown
      console.log('✅ Mock OTP sent successfully')

      // Also try real OTP sending (will fail gracefully if Firebase not configured)
      try {
        const result = await dispatch(sendMobileOTP({ mobile_no: phoneNumber }))
        if (result.payload?.success) {
          console.log('✅ Real OTP also sent successfully')
        }
      } catch (realOtpError) {
        console.log('⚠️ Real OTP sending failed (using mock):', realOtpError.message)
      }
    } catch (error) {
      console.error('❌ OTP sending error:', error)
    }
  }

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      return
    }

    try {
      // Mock OTP verification for development (123456)
      if (otp === '123456') {
        console.log('✅ Mock OTP verified successfully')
        console.log('📞 Calling onSuccess callback...')
        onSuccess?.({ success: true, message: 'OTP verified successfully' })
        console.log('📞 onSuccess callback called')
        handleClose()
        return
      }

      // Try Firebase OTP verification for other codes
      const result = await dispatch(verifyFirebaseOTP({
        otp,
        phoneNumber: phoneNumber
      }))

      if (result.payload?.success) {
        console.log('✅ OTP verified successfully')
        onSuccess?.(result.payload)
        handleClose()
      } else {
        console.error('❌ Failed to verify OTP:', result.payload)
      }
    } catch (error) {
      console.error('❌ OTP verification error:', error)
    }
  }

  const handleResendOTP = () => {
    setOtp('')
    setCountdown(60)
    handleSendOTP()
  }

  const handleClose = () => {
    setOtp('')
    setStep('send')
    setOtpSent(false)
    setCountdown(0)
    onClose()
  }

  const formatPhoneNumber = (phone) => {
    // Format phone number for display
    if (!phone) return 'N/A'
    if (phone.startsWith('+')) {
      return phone
    }
    return `+${phone}`
  }

  // Allow modal to render even without phone number for mock verification

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          p: 1
        }
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={1}>
            <PhoneIcon color="primary" />
            <Typography variant="h6">
              {step === 'send' ? 'Send OTP' : 'Verify OTP'}
            </Typography>
          </Box>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {step === 'send' ? (
          <Box>
            <Typography variant="body1" sx={{ mb: 2 }}>
              We'll send a verification code to:
            </Typography>
            <Typography variant="h6" color="primary" sx={{ mb: 3 }}>
              {phoneNumber ? formatPhoneNumber(phoneNumber) : 'Mock Phone Number'}
            </Typography>
            <Button
              variant="contained"
              fullWidth
              onClick={handleSendOTP}
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} /> : <PhoneIcon />}
            >
              {loading ? 'Sending...' : 'Send OTP'}
            </Button>
          </Box>
        ) : (
          <Box>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Enter the 6-digit code sent to:
            </Typography>
            <Typography variant="h6" color="primary" sx={{ mb: 2 }}>
              {phoneNumber ? formatPhoneNumber(phoneNumber) : 'Mock Phone Number'}
            </Typography>

            {/* Mock OTP indicator for development */}
            <Alert severity="info" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>Development Mode:</strong> Use OTP <strong>123456</strong> for testing
              </Typography>
            </Alert>

            <TextField
              fullWidth
              label="OTP Code"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="123456"
              inputProps={{ maxLength: 6 }}
              sx={{ mb: 2 }}
            />

            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Button
                variant="outlined"
                onClick={handleResendOTP}
                disabled={countdown > 0 || loading}
              >
                {countdown > 0 ? `Resend in ${countdown}s` : 'Resend OTP'}
              </Button>

              <Button
                variant="contained"
                onClick={handleVerifyOTP}
                disabled={otp.length !== 6 || loading}
                startIcon={loading ? <CircularProgress size={20} /> : null}
              >
                {loading ? 'Verifying...' : 'Verify'}
              </Button>
            </Box>
          </Box>
        )}

        {/* Hidden reCAPTCHA container */}
        <div id="recaptcha-container" style={{ display: 'none' }}></div>
      </DialogContent>
    </Dialog>
  )
}

export default PhoneVerificationModal
