import React, { useState } from 'react'
import {
  Box,
  Button,
  Typography,
  CircularProgress,
  Alert,
  Paper
} from '@mui/material'
import { CloudUpload, Image as ImageIcon } from '@mui/icons-material'
import { useUploadImageMutation } from '../api/company'

const ImageUploader = ({
  type = 'logo', // 'logo' or 'banner'
  currentImageUrl,
  onUploadSuccess,
  onUploadError,
  maxSize = 5 * 1024 * 1024, // 5MB
  acceptedTypes = ['image/jpeg', 'image/png', 'image/webp']
}) => {
  const [uploadImage, { isLoading }] = useUploadImageMutation()
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState(null)

  const handleFileSelect = async (file) => {
    console.log('🖼️ ImageUploader - File selected:', {
      name: file.name,
      size: file.size,
      type: file.type,
      uploadType: type
    })

    setError(null)

    // Validate file size
    if (file.size > maxSize) {
      const errorMsg = `File size must be less than ${maxSize / (1024 * 1024)}MB`
      console.log('❌ File size validation failed:', errorMsg)
      setError(errorMsg)
      return
    }

    // Validate file type
    if (!acceptedTypes.includes(file.type)) {
      const errorMsg = 'Please select a valid image file (JPEG, PNG, or WebP)'
      console.log('❌ File type validation failed:', errorMsg)
      setError(errorMsg)
      return
    }

    console.log('✅ File validation passed, starting upload...')

    try {
      const formData = new FormData()
      formData.append('image', file)
      formData.append('type', type)

      console.log('📤 ImageUploader - Sending upload request:', {
        formDataKeys: Array.from(formData.keys()),
        fileSize: file.size,
        fileType: file.type,
        uploadType: type
      })

      const result = await uploadImage(formData).unwrap()

      console.log('📥 ImageUploader - Upload response:', result)

      if (result.success) {
        console.log('✅ ImageUploader - Upload successful:', result.data)
        onUploadSuccess?.(result.data.url)
      } else {
        console.log('❌ ImageUploader - Upload failed:', result.message)
        throw new Error(result.message || 'Upload failed')
      }
    } catch (err) {
      console.error('❌ ImageUploader - Upload error:', err)
      const errorMessage = err.message || 'Upload failed. Please try again.'
      setError(errorMessage)
      onUploadError?.(errorMessage)
    }
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    console.log('🎯 ImageUploader - File dropped:', e.dataTransfer.files)
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      console.log('📁 ImageUploader - Processing dropped file:', e.dataTransfer.files[0])
      handleFileSelect(e.dataTransfer.files[0])
    }
  }

  const handleFileInput = (e) => {
    console.log('📁 ImageUploader - File input changed:', e.target.files)
    if (e.target.files && e.target.files[0]) {
      console.log('📁 ImageUploader - Processing selected file:', e.target.files[0])
      handleFileSelect(e.target.files[0])
    }
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Paper
        variant="outlined"
        sx={{
          p: 6, // p-6 (24px)
          textAlign: 'center',
          border: dragActive ? '2px dashed hsl(225, 73%, 57%)' : '2px dashed hsl(214, 32%, 91%)', // Primary Blue or Default Border
          backgroundColor: dragActive ? 'hsl(225, 73%, 57%, 0.1)' : 'hsl(0, 0%, 100%)', // Primary Blue with 10% opacity or Card Background
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          borderRadius: '8px', // rounded-lg
          '&:hover': {
            borderColor: 'hsl(225, 73%, 57%)', // Primary Blue
            backgroundColor: 'hsl(225, 73%, 57%, 0.1)' // Primary Blue with 10% opacity
          }
        }}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.getElementById(`file-input-${type}`).click()}
      >
        <input
          id={`file-input-${type}`}
          type="file"
          accept={acceptedTypes.join(',')}
          onChange={handleFileInput}
          style={{ display: 'none' }}
          disabled={isLoading}
        />

        {isLoading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <CircularProgress size={40} />
            <Typography
              variant="body2"
              sx={{
                mt: 1,
                color: 'hsl(215, 16%, 47%)', // Secondary Text (Muted Foreground)
                fontSize: '0.875rem' // text-sm
              }}
            >
              Uploading...
            </Typography>
          </Box>
        ) : (
          <Box>
            <CloudUpload sx={{ fontSize: 48, color: 'hsl(215, 16%, 47%)', mb: 1 }} />
            <Typography
              variant="h6"
              gutterBottom
              sx={{
                fontWeight: 'bold', // font-bold (700)
                color: 'hsl(222, 47%, 11%)', // Primary Text
                fontSize: '1.125rem' // text-lg
              }}
            >
              {type === 'logo' ? 'Upload Company Logo' : 'Upload Company Banner'}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'hsl(215, 16%, 47%)', // Secondary Text (Muted Foreground)
                fontSize: '0.875rem', // text-sm
                mb: 1
              }}
            >
              Drag and drop an image here, or click to select
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: 'hsl(215, 16%, 47%)', // Secondary Text (Muted Foreground)
                fontSize: '0.75rem' // text-xs
              }}
            >
              Max size: {maxSize / (1024 * 1024)}MB • Formats: JPEG, PNG, WebP
            </Typography>
          </Box>
        )}
      </Paper>

      {/* Current Image Preview */}
      {currentImageUrl && (
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Typography
            variant="subtitle2"
            gutterBottom
            sx={{
              fontWeight: 'bold', // font-bold (700)
              color: 'hsl(222, 47%, 11%)', // Primary Text
              fontSize: '0.875rem' // text-sm
            }}
          >
            Current {type}:
          </Typography>
          <Box
            component="img"
            src={currentImageUrl}
            alt={`Current ${type}`}
            sx={{
              maxWidth: type === 'logo' ? 150 : '100%',
              maxHeight: type === 'logo' ? 150 : 200,
              objectFit: 'cover',
              borderRadius: '8px', // rounded-lg
              border: '1px solid hsl(214, 32%, 91%)' // Default Border
            }}
          />
        </Box>
      )}

      {/* Error Display */}
      {error && (
        <Alert
          severity="error"
          sx={{
            mt: 2,
            backgroundColor: 'hsl(0, 84%, 97%)', // Error background light
            border: '1px solid hsl(0, 84%, 60%)', // Error border
            color: 'hsl(0, 84%, 45%)', // Error text
            borderRadius: '8px' // rounded-lg
          }}
        >
          {error}
        </Alert>
      )}
    </Box>
  )
}

export default ImageUploader

