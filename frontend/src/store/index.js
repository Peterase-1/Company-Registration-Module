import { configureStore } from '@reduxjs/toolkit'
import { companyApi } from '../api/company'
import authSlice from './slices/authSlice'
import companySlice from './slices/companySlice'

export const store = configureStore({
  reducer: {
    auth: authSlice,
    company: companySlice,
    [companyApi.reducerPath]: companyApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }).concat(companyApi.middleware),
})

// TypeScript types (commented out for JavaScript)
// export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatch
