import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token
    console.log('🔑 Company API - Token from state:', token ? token.substring(0, 20) + '...' : 'No token')
    if (token) {
      headers.set('authorization', `Bearer ${token}`)
      console.log('✅ Company API - Authorization header set')
    } else {
      console.log('❌ Company API - No token found in state')
    }
    return headers
  }
})

export const companyApi = createApi({
  reducerPath: 'companyApi',
  baseQuery,
  tagTypes: ['Company'],
  endpoints: (builder) => ({
    getCompanyProfile: builder.query({
      query: () => '/company/profile',
      providesTags: ['Company']
    }),
    createCompany: builder.mutation({
      query: (data) => ({
        url: '/company/register',
        method: 'POST',
        body: data
      }),
      invalidatesTags: ['Company']
    }),
    updateCompanyProfile: builder.mutation({
      query: (data) => ({
        url: '/company/profile',
        method: 'PUT',
        body: data
      }),
      invalidatesTags: ['Company']
    }),
    uploadImage: builder.mutation({
      query: (formData) => {
        console.log('📤 Company API - Upload image request:', {
          url: '/company/upload-image',
          formDataKeys: Array.from(formData.keys()),
          hasImage: formData.has('image'),
          hasType: formData.has('type')
        })
        return {
          url: '/company/upload-image',
          method: 'POST',
          body: formData
        }
      },
      invalidatesTags: ['Company']
    }),
    uploadLogo: builder.mutation({
      query: (formData) => ({
        url: '/company/upload-logo',
        method: 'POST',
        body: formData
      }),
      invalidatesTags: ['Company']
    }),
    uploadBanner: builder.mutation({
      query: (formData) => ({
        url: '/company/upload-banner',
        method: 'POST',
        body: formData
      }),
      invalidatesTags: ['Company']
    })
  })
})

export const {
  useGetCompanyProfileQuery,
  useCreateCompanyMutation,
  useUpdateCompanyProfileMutation,
  useUploadImageMutation,
  useUploadLogoMutation,
  useUploadBannerMutation
} = companyApi
