// Validation utility functions that match backend validation

export const validationRules = {
  // Company name validation
  company_name: {
    required: 'Company name is required',
    minLength: {
      value: 2,
      message: 'Company name must be at least 2 characters'
    },
    maxLength: {
      value: 100,
      message: 'Company name must be less than 100 characters'
    },
    pattern: {
      value: /^[a-zA-Z0-9\s\-&.,()]+$/,
      message: 'Company name can only contain letters, numbers, spaces, and basic punctuation'
    }
  },

  // Address validation
  address: {
    required: 'Address is required',
    minLength: {
      value: 5,
      message: 'Address must be at least 5 characters'
    },
    maxLength: {
      value: 200,
      message: 'Address must be less than 200 characters'
    }
  },

  // City validation
  city: {
    required: 'City is required',
    minLength: {
      value: 2,
      message: 'City must be at least 2 characters'
    },
    maxLength: {
      value: 50,
      message: 'City must be less than 50 characters'
    },
    pattern: {
      value: /^[a-zA-Z\s\-']+$/,
      message: 'City can only contain letters, spaces, hyphens, and apostrophes'
    }
  },

  // State validation
  state: {
    required: 'State is required',
    minLength: {
      value: 2,
      message: 'State must be at least 2 characters'
    },
    maxLength: {
      value: 50,
      message: 'State must be less than 50 characters'
    },
    pattern: {
      value: /^[a-zA-Z\s\-']+$/,
      message: 'State can only contain letters, spaces, hyphens, and apostrophes'
    }
  },

  // Country validation
  country: {
    required: 'Country is required',
    minLength: {
      value: 2,
      message: 'Country must be at least 2 characters'
    },
    maxLength: {
      value: 50,
      message: 'Country must be less than 50 characters'
    },
    pattern: {
      value: /^[a-zA-Z\s\-']+$/,
      message: 'Country can only contain letters, spaces, hyphens, and apostrophes'
    }
  },

  // Postal code validation
  postal_code: {
    required: 'Postal code is required',
    minLength: {
      value: 3,
      message: 'Postal code must be at least 3 characters'
    },
    maxLength: {
      value: 20,
      message: 'Postal code must be less than 20 characters'
    },
    pattern: {
      value: /^[a-zA-Z0-9\s\-]+$/,
      message: 'Postal code can only contain letters, numbers, spaces, and hyphens'
    }
  },

  // Industry validation
  industry: {
    required: 'Industry is required',
    minLength: {
      value: 2,
      message: 'Industry must be at least 2 characters'
    },
    maxLength: {
      value: 50,
      message: 'Industry must be less than 50 characters'
    }
  },

  // Website validation
  website: {
    pattern: {
      value: /^https?:\/\/.+/,
      message: 'Website must be a valid URL (starting with http:// or https://)'
    }
  },

  // Founded date validation
  founded_date: {
    pattern: {
      value: /^\d{4}-\d{2}-\d{2}$/,
      message: 'Founded date must be in YYYY-MM-DD format'
    },
    validate: (value) => {
      if (!value) return true
      const date = new Date(value)
      const currentYear = new Date().getFullYear()
      if (date.getFullYear() < 1800 || date.getFullYear() > currentYear) {
        return 'Founded date must be between 1800 and current year'
      }
      return true
    }
  },

  // Description validation
  description: {
    maxLength: {
      value: 1000,
      message: 'Description must be less than 1000 characters'
    }
  },

  // Social links validation
  social_links: {
    linkedin: {
      pattern: {
        value: /^https?:\/\/(www\.)?linkedin\.com\/.+/,
        message: 'LinkedIn must be a valid LinkedIn URL'
      }
    },
    twitter: {
      pattern: {
        value: /^https?:\/\/(www\.)?twitter\.com\/.+/,
        message: 'Twitter must be a valid Twitter URL'
      }
    },
    facebook: {
      pattern: {
        value: /^https?:\/\/(www\.)?facebook\.com\/.+/,
        message: 'Facebook must be a valid Facebook URL'
      }
    },
    instagram: {
      pattern: {
        value: /^https?:\/\/(www\.)?instagram\.com\/.+/,
        message: 'Instagram must be a valid Instagram URL'
      }
    }
  },

  // Phone number validation
  phone_number: {
    required: 'Phone number is required',
    pattern: {
      value: /^[\+]?[1-9][\d]{0,15}$/,
      message: 'Please enter a valid phone number'
    }
  },

  // Email validation
  email: {
    required: 'Email is required',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Please enter a valid email address'
    }
  },

  // Website validation
  website: {
    pattern: {
      value: /^https?:\/\/(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/.*)?$/,
      message: 'Please enter a valid website URL (e.g., https://example.com)'
    }
  },

  // Individual social link fields (optional with flexible validation)
  linkedin: {
    pattern: {
      value: /^(https?:\/\/(www\.)?linkedin\.com\/.+|https:\/\/linkedin\.com\/your-company)$/,
      message: 'LinkedIn must be a valid LinkedIn URL or placeholder'
    }
  },
  twitter: {
    pattern: {
      value: /^(https?:\/\/(www\.)?twitter\.com\/.+|https:\/\/twitter\.com\/your-company)$/,
      message: 'Twitter must be a valid Twitter URL or placeholder'
    }
  },
  facebook: {
    pattern: {
      value: /^(https?:\/\/(www\.)?facebook\.com\/.+|https:\/\/facebook\.com\/your-company)$/,
      message: 'Facebook must be a valid Facebook URL or placeholder'
    }
  },
  instagram: {
    pattern: {
      value: /^(https?:\/\/(www\.)?instagram\.com\/.+|https:\/\/instagram\.com\/your-company)$/,
      message: 'Instagram must be a valid Instagram URL or placeholder'
    }
  }
}

// Helper function to get validation rules for a field
export const getValidationRules = (fieldName, isRequired = true) => {
  const rules = validationRules[fieldName]
  if (!rules) return {}

  const validationRulesObj = {}

  if (isRequired && rules.required) {
    validationRulesObj.required = rules.required
  }

  if (rules.minLength) {
    validationRulesObj.minLength = rules.minLength
  }

  if (rules.maxLength) {
    validationRulesObj.maxLength = rules.maxLength
  }

  if (rules.pattern) {
    validationRulesObj.pattern = rules.pattern
  }

  if (rules.validate) {
    validationRulesObj.validate = rules.validate
  }

  return validationRulesObj
}

// Helper function to get placeholder text
export const getPlaceholder = (fieldName) => {
  const placeholders = {
    company_name: 'Enter your company name (e.g., Acme Corporation)',
    address: 'Enter your company address (e.g., 123 Main St, Suite 100)',
    city: 'Enter city name (e.g., New York)',
    state: 'Enter state or province (e.g., New York)',
    country: 'Enter country name (e.g., United States)',
    postal_code: 'Enter postal code (e.g., 10001)',
    industry: 'Select or enter your industry (e.g., Technology)',
    website: 'Enter your company website (e.g., https://www.company.com)',
    founded_date: 'Select founding date (YYYY-MM-DD)',
    description: 'Describe your company, mission, and what makes you unique...',
    linkedin: 'Enter LinkedIn company page URL (e.g., https://linkedin.com/company/your-company)',
    twitter: 'Enter Twitter company page URL (e.g., https://twitter.com/your-company)',
    facebook: 'Enter Facebook company page URL (e.g., https://facebook.com/your-company)',
    instagram: 'Enter Instagram company page URL (e.g., https://instagram.com/your-company)'
  }

  return placeholders[fieldName] || `Enter ${fieldName.replace('_', ' ')}`
}

// Helper function to get helper text
export const getHelperText = (fieldName, isRequired = true) => {
  const helperTexts = {
    company_name: isRequired ? 'Required. 2-100 characters.' : 'Optional. 2-100 characters.',
    address: isRequired ? 'Required. 5-200 characters.' : 'Optional. 5-200 characters.',
    city: isRequired ? 'Required. 2-50 characters.' : 'Optional. 2-50 characters.',
    state: isRequired ? 'Required. 2-50 characters.' : 'Optional. 2-50 characters.',
    country: isRequired ? 'Required. 2-50 characters.' : 'Optional. 2-50 characters.',
    postal_code: isRequired ? 'Required. 3-20 characters.' : 'Optional. 3-20 characters.',
    industry: isRequired ? 'Required. 2-50 characters.' : 'Optional. 2-50 characters.',
    website: 'Optional. Must be a valid URL starting with http:// or https://',
    founded_date: 'Optional. Select the date your company was founded.',
    description: 'Optional. Maximum 1000 characters.',
    linkedin: 'Optional. Must be a valid LinkedIn company page URL.',
    twitter: 'Optional. Must be a valid Twitter company page URL.',
    facebook: 'Optional. Must be a valid Facebook company page URL.',
    instagram: 'Optional. Must be a valid Instagram company page URL.'
  }

  return helperTexts[fieldName] || ''
}
