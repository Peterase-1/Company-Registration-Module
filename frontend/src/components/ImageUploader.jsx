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
  // Debug logging
  console.log(`🖼️ ImageUploader (${type}) - Props:`, {
    type,
    currentImageUrl,
    hasCurrentImage: !!currentImageUrl
  })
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
      <Typography
        variant="subtitle1"
        sx={{
          mb: 2,
          fontWeight: 600,
          color: '#1a1a1a',
          fontSize: '0.875rem',
          fontFamily: 'Inter, sans-serif'
        }}
      >
        {type === 'logo' ? 'Upload Logo' : 'Banner Image'}
      </Typography>

      <Paper
        variant="outlined"
        sx={{
          p: 4,
          textAlign: 'center',
          border: dragActive ? '2px dashed #1976d2' : '2px dashed #e0e0e0',
          backgroundColor: dragActive ? 'rgba(25, 118, 210, 0.05)' : '#ffffff',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          borderRadius: '8px',
          minHeight: type === 'logo' ? '200px' : '150px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          '&:hover': {
            borderColor: '#1976d2',
            backgroundColor: 'rgba(25, 118, 210, 0.05)'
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
                color: '#666',
                fontSize: '0.875rem',
                fontFamily: 'Inter, sans-serif'
              }}
            >
              Uploading...
            </Typography>
          </Box>
        ) : (
          <Box>
            <CloudUpload sx={{ fontSize: 48, color: '#666', mb: 2 }} />
            <Typography
              variant="body1"
              gutterBottom
              sx={{
                fontWeight: 500,
                color: '#1a1a1a',
                fontSize: '0.875rem',
                fontFamily: 'Inter, sans-serif',
                mb: 1
              }}
            >
              Browse photo or drop here
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: '#666',
                fontSize: '0.75rem',
                fontFamily: 'Inter, sans-serif',
                display: 'block',
                lineHeight: 1.4
              }}
            >
              {type === 'logo'
                ? 'A photo larger than 400 pixels work best. Max photo size 5 MB.'
                : 'Banner images optical dimension 1520x400. Supported format JPEG, PNG. Max photo size 5 MB.'
              }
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

