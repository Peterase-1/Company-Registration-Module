import authSlice, { loginUser, registerUser, logoutUser, getUserProfile } from '../src/store/slices/authSlice'

describe('authSlice', () => {
  const initialState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null
  }

  test('should return the initial state', () => {
    expect(authSlice(undefined, { type: 'unknown' })).toEqual(initialState)
  })

  test('should handle loginUser.pending', () => {
    const action = { type: loginUser.pending.type }
    const state = authSlice(initialState, action)
    expect(state.loading).toBe(true)
    expect(state.error).toBe(null)
  })

  test('should handle loginUser.fulfilled', () => {
    const mockUser = {
      id: 1,
      email: 'test@example.com',
      full_name: 'Test User'
    }
    const action = {
      type: loginUser.fulfilled.type,
      payload: {
        success: true,
        data: { user: mockUser, token: 'mock-token' }
      }
    }
    const state = authSlice(initialState, action)
    expect(state.user).toEqual(mockUser)
    expect(state.isAuthenticated).toBe(true)
    expect(state.loading).toBe(false)
    expect(state.error).toBe(null)
  })

  test('should handle loginUser.rejected', () => {
    const action = {
      type: loginUser.rejected.type,
      error: { message: 'Login failed' }
    }
    const state = authSlice(initialState, action)
    expect(state.loading).toBe(false)
    expect(state.error).toBe('Login failed')
    expect(state.isAuthenticated).toBe(false)
  })

  test('should handle registerUser.pending', () => {
    const action = { type: registerUser.pending.type }
    const state = authSlice(initialState, action)
    expect(state.loading).toBe(true)
    expect(state.error).toBe(null)
  })

  test('should handle registerUser.fulfilled', () => {
    const mockUser = {
      id: 1,
      email: 'newuser@example.com',
      full_name: 'New User'
    }
    const action = {
      type: registerUser.fulfilled.type,
      payload: {
        success: true,
        data: { user: mockUser, token: 'mock-token' }
      }
    }
    const state = authSlice(initialState, action)
    expect(state.user).toEqual(mockUser)
    expect(state.isAuthenticated).toBe(true)
    expect(state.loading).toBe(false)
    expect(state.error).toBe(null)
  })

  test('should handle registerUser.rejected', () => {
    const action = {
      type: registerUser.rejected.type,
      error: { message: 'Registration failed' }
    }
    const state = authSlice(initialState, action)
    expect(state.loading).toBe(false)
    expect(state.error).toBe('Registration failed')
    expect(state.isAuthenticated).toBe(false)
  })

  test('should handle logoutUser', () => {
    const currentState = {
      user: { id: 1, email: 'test@example.com' },
      isAuthenticated: true,
      loading: false,
      error: null
    }
    const action = { type: logoutUser.type }
    const state = authSlice(currentState, action)
    expect(state.user).toBe(null)
    expect(state.isAuthenticated).toBe(false)
    expect(state.loading).toBe(false)
    expect(state.error).toBe(null)
  })

  test('should handle getUserProfile.pending', () => {
    const action = { type: getUserProfile.pending.type }
    const state = authSlice(initialState, action)
    expect(state.loading).toBe(true)
    expect(state.error).toBe(null)
  })

  test('should handle getUserProfile.fulfilled', () => {
    const mockUser = {
      id: 1,
      email: 'test@example.com',
      full_name: 'Test User',
      is_mail_verified: true,
      is_mo_verified: false
    }
    const action = {
      type: getUserProfile.fulfilled.type,
      payload: {
        success: true,
        data: mockUser
      }
    }
    const state = authSlice(initialState, action)
    expect(state.user).toEqual(mockUser)
    expect(state.loading).toBe(false)
    expect(state.error).toBe(null)
  })

  test('should handle getUserProfile.rejected', () => {
    const action = {
      type: getUserProfile.rejected.type,
      error: { message: 'Failed to fetch user profile' }
    }
    const state = authSlice(initialState, action)
    expect(state.loading).toBe(false)
    expect(state.error).toBe('Failed to fetch user profile')
  })
})
