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

  // Debug logging (commented out to prevent console spam)
  // console.log('📱 PhoneVerificationModal props:', { open, phoneNumber, onClose: !!onClose, onSuccess: !!onSuccess })

  const [otp, setOtp] = useState('')
  const [step, setStep] = useState('send') // 'send' or 'verify'
  const [countdown, setCountdown] = useState(0)
  const [otpSent, setOtpSent] = useState(false)

  // Initialize reCAPTCHA when modal opens
  useEffect(() => {
    if (open) {
      // Initialize reCAPTCHA
      const initRecaptcha = async () => {
        try {
          const { firebaseAuth } = await import('../services/firebaseAuth')
          const success = firebaseAuth.phoneAuth.initRecaptcha('recaptcha-container')
          if (success) {
            console.log('✅ reCAPTCHA initialized')
          }
        } catch (error) {
          console.error('❌ Failed to initialize reCAPTCHA:', error)
        }
      }
      initRecaptcha()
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
      const result = await dispatch(sendMobileOTP({ mobile_no: phoneNumber }))

      if (result.payload?.success) {
        setOtpSent(true)
        setStep('verify')
        setCountdown(60) // 60 seconds countdown
        console.log('✅ OTP sent successfully')
      } else {
        console.error('❌ Failed to send OTP:', result.payload)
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

  // Don't render if no phone number
  if (!phoneNumber) {
    return null
  }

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
              {formatPhoneNumber(phoneNumber)}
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
            <Typography variant="h6" color="primary" sx={{ mb: 3 }}>
              {formatPhoneNumber(phoneNumber)}
            </Typography>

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
