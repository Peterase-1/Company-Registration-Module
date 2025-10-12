import React from 'react'
import { Box, Stepper, Step, StepLabel, Button, Typography } from '@mui/material'

const FormStep = ({
  activeStep,
  steps,
  handleNext,
  handleBack,
  handleReset,
  isStepValid = true,
  isLastStep = false
}) => {
  return (
    <Box sx={{ width: '100%', mb: 6 }}> {/* mb-6 (24px) */}
      <Stepper
        activeStep={activeStep}
        alternativeLabel
        sx={{
          '& .MuiStepLabel-label': {
            color: 'hsl(215, 16%, 47%)', // Secondary Text (Muted Foreground)
            fontSize: '0.875rem' // text-sm
          },
          '& .MuiStepLabel-active': {
            color: 'hsl(225, 73%, 57%)' // Primary Blue
          }
        }}
      >
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
        <Button
          color="inherit"
          disabled={activeStep === 0}
          onClick={handleBack}
          variant="outlined"
          sx={{
            mr: 1,
            borderColor: 'hsl(214, 32%, 91%)', // Default Border
            color: 'hsl(222, 47%, 11%)', // Primary Text
            textTransform: 'none',
            '&:hover': {
              borderColor: 'hsl(225, 73%, 57%)', // Primary Blue
              backgroundColor: 'hsl(225, 73%, 57%, 0.1)' // Primary Blue with 10% opacity
            }
          }}
        >
          Back
        </Button>
        <Box sx={{ flex: '1 1 auto' }} />
        {activeStep === steps.length - 1 ? (
          <Button
            onClick={handleReset}
            variant="outlined"
            sx={{
              borderColor: 'hsl(214, 32%, 91%)', // Default Border
              color: 'hsl(222, 47%, 11%)', // Primary Text
              textTransform: 'none',
              '&:hover': {
                borderColor: 'hsl(225, 73%, 57%)', // Primary Blue
                backgroundColor: 'hsl(225, 73%, 57%, 0.1)' // Primary Blue with 10% opacity
              }
            }}
          >
            Reset
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            disabled={!isStepValid}
            variant="contained"
            sx={{
              height: '48px', // h-12
              backgroundColor: 'hsl(225, 73%, 57%)', // Primary Blue
              borderRadius: '6px', // rounded-md
              textTransform: 'none',
              fontSize: '1rem', // text-base
              fontWeight: 500, // font-medium
              px: 4, // px-4 (16px)
              '&:hover': {
                backgroundColor: 'hsl(225, 73%, 52%)' // Hover state (90% opacity)
              },
              '&:active': {
                backgroundColor: 'hsl(225, 73%, 47%)' // Active state
              },
              '&:focus': {
                boxShadow: '0 0 0 2px hsl(225, 73%, 57%, 0.2)' // Focus ring
              }
            }}
          >
            {isLastStep ? 'Complete' : 'Next'}
          </Button>
        )}
      </Box>
    </Box>
  )
}

export default FormStep


