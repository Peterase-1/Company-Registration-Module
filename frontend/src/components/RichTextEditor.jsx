import React, { useMemo } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import { Box, Typography } from '@mui/material'

const RichTextEditor = ({ value, onChange, placeholder, error, helperText, label }) => {
  const modules = useMemo(() => ({
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      ['link'],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      [{ 'indent': '-1' }, { 'indent': '+1' }],
      [{ 'align': [] }],
      ['clean']
    ],
  }), [])

  const formats = [
    'header', 'bold', 'italic', 'underline', 'strike',
    'link', 'list', 'bullet', 'indent', 'align'
  ]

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
          '& .ql-container': {
            border: error ? '1px solid #d32f2f' : '1px solid #e0e0e0',
            borderRadius: '8px',
            borderTop: 'none',
            fontSize: '0.875rem',
            fontFamily: 'Inter, sans-serif'
          },
          '& .ql-toolbar': {
            border: error ? '1px solid #d32f2f' : '1px solid #e0e0e0',
            borderRadius: '8px 8px 0 0',
            borderBottom: 'none',
            backgroundColor: '#fafafa'
          },
          '& .ql-editor': {
            minHeight: '120px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.875rem',
            lineHeight: 1.5,
            '&.ql-blank::before': {
              fontStyle: 'normal',
              color: '#999',
              fontFamily: 'Inter, sans-serif'
            }
          },
          '& .ql-toolbar .ql-stroke': {
            stroke: '#666'
          },
          '& .ql-toolbar .ql-fill': {
            fill: '#666'
          },
          '& .ql-toolbar button:hover': {
            color: '#1976d2'
          },
          '& .ql-toolbar button.ql-active': {
            color: '#1976d2',
            backgroundColor: 'rgba(25, 118, 210, 0.1)'
          }
        }}
      >
        <ReactQuill
          theme="snow"
          value={value}
          onChange={onChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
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



