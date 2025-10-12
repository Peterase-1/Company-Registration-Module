import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { initializeAuth } from '../store/slices/authSlice'

const AuthProvider = ({ children }) => {
  const dispatch = useDispatch()

  useEffect(() => {
    // Initialize auth state when app starts
    console.log('🚀 Initializing auth state...')
    dispatch(initializeAuth())
  }, [dispatch])

  return children
}

export default AuthProvider

