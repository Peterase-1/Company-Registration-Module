import React from 'react'
import MDEditor from '@uiw/react-md-editor'
import { Box, Typography } from '@mui/material'

const RichTextEditor = ({ value, onChange, placeholder, error, helperText, label }) => {

  return (
    <Box sx={{ width: '100%' }}>
      {label && (
        <Typography
          variant="body1"
          sx={{
            mb: 1,
            fontWeight: 500,
            color: '#1a1a1a',
            fontSize: '0.875rem'
          }}
        >
          {label}
        </Typography>
      )}

      <Box
        sx={{
          '& .w-md-editor': {
            border: error ? '1px solid #d32f2f' : '1px solid #e0e0e0',
            borderRadius: '8px',
            fontFamily: 'Inter, sans-serif'
          },
          '& .w-md-editor-toolbar': {
            backgroundColor: '#fafafa',
            borderBottom: '1px solid #e0e0e0'
          },
          '& .w-md-editor-text': {
            minHeight: '120px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.875rem',
            lineHeight: 1.5
          },
          '& .w-md-editor-text-input': {
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.875rem',
            lineHeight: 1.5,
            '&::placeholder': {
              color: '#999',
              fontFamily: 'Inter, sans-serif'
            }
          }
        }}
      >
        <MDEditor
          value={value || ''}
          onChange={onChange}
          placeholder={placeholder}
          data-color-mode="light"
          height={120}
        />
      </Box>

      {helperText && (
        <Typography
          variant="caption"
          sx={{
            mt: 0.5,
            color: error ? '#d32f2f' : '#666',
            fontSize: '0.75rem',
            fontFamily: 'Inter, sans-serif'
          }}
        >
          {helperText}
        </Typography>
      )}
    </Box>
  )
}

export default RichTextEditor




