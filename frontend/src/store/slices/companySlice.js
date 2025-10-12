import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/auth'

// Async thunks
export const registerCompany = createAsyncThunk(
  'company/registerCompany',
  async (companyData, { rejectWithValue }) => {
    try {
      const response = await api.post('/company/register', companyData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Company registration failed')
    }
  }
)

export const getCompanyProfile = createAsyncThunk(
  'company/getCompanyProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/company/profile')
      return response.data
    } catch (error) {
      // Handle 404 as "no company profile exists" - not an error
      if (error.response?.status === 404) {
        console.log('ℹ️ No company profile found - user needs to create one')
        return { success: true, data: null, message: 'No company profile found' }
      }
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch company profile')
    }
  }
)

export const updateCompanyProfile = createAsyncThunk(
  'company/updateCompanyProfile',
  async (companyData, { rejectWithValue }) => {
    try {
      const response = await api.put('/company/profile', companyData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update company profile')
    }
  }
)

export const uploadLogo = createAsyncThunk(
  'company/uploadLogo',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await api.post('/company/upload-logo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Logo upload failed')
    }
  }
)

export const uploadBanner = createAsyncThunk(
  'company/uploadBanner',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await api.post('/company/upload-banner', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Banner upload failed')
    }
  }
)

const initialState = {
  company: null,
  loading: false,
  error: null,
}

const companySlice = createSlice({
  name: 'company',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearCompany: (state) => {
      state.company = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Register Company
      .addCase(registerCompany.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerCompany.fulfilled, (state, action) => {
        state.loading = false
        state.company = action.payload.data
      })
      .addCase(registerCompany.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Get Company Profile
      .addCase(getCompanyProfile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getCompanyProfile.fulfilled, (state, action) => {
        state.loading = false
        state.company = action.payload.data
      })
      .addCase(getCompanyProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Update Company Profile
      .addCase(updateCompanyProfile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateCompanyProfile.fulfilled, (state, action) => {
        state.loading = false
        console.log('🔄 Update company profile fulfilled:', action.payload)
        state.company = action.payload.data
        console.log('🔄 Company state updated:', state.company)
      })
      .addCase(updateCompanyProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Upload Logo
      .addCase(uploadLogo.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(uploadLogo.fulfilled, (state, action) => {
        state.loading = false
        if (state.company) {
          state.company.logo_url = action.payload.logo_url
        }
      })
      .addCase(uploadLogo.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Upload Banner
      .addCase(uploadBanner.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(uploadBanner.fulfilled, (state, action) => {
        state.loading = false
        if (state.company) {
          state.company.banner_url = action.payload.banner_url
        }
      })
      .addCase(uploadBanner.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError, clearCompany } = companySlice.actions
export default companySlice.reducer
