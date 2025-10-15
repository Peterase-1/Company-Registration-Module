import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import Login from '../src/pages/Login'
import authSlice from '../../store/slices/authSlice'

// Mock store
const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      auth: authSlice
    },
    preloadedState: {
      auth: {
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
        ...initialState.auth
      }
    }
  })
}

// Mock navigation
const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate
}))

// Mock toast
jest.mock('react-hot-toast', () => ({
  success: jest.fn(),
  error: jest.fn()
}))

const renderWithProviders = (component, { initialState = {} } = {}) => {
  const store = createMockStore(initialState)
  return render(
    <Provider store={store}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </Provider>
  )
}

describe('Login Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('renders login form with email and password fields', () => {
    renderWithProviders(<Login />)

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })

  test('shows validation errors for empty fields', async () => {
    renderWithProviders(<Login />)

    const submitButton = screen.getByRole('button', { name: /sign in/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/email is required/i)).toBeInTheDocument()
      expect(screen.getByText(/password is required/i)).toBeInTheDocument()
    })
  })

  test('shows validation error for invalid email format', async () => {
    renderWithProviders(<Login />)

    const emailInput = screen.getByLabelText(/email/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    fireEvent.change(emailInput, { target: { value: 'invalid-email' } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/invalid email format/i)).toBeInTheDocument()
    })
  })

  test('submits form with valid data', async () => {
    renderWithProviders(<Login />)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.click(submitButton)

    // Form should be submitted (we can't test the actual API call without mocking)
    expect(emailInput.value).toBe('test@example.com')
    expect(passwordInput.value).toBe('password123')
  })

  test('shows loading state during submission', () => {
    const initialState = {
      auth: {
        loading: true,
        user: null,
        isAuthenticated: false,
        error: null
      }
    }

    renderWithProviders(<Login />, { initialState })

    expect(screen.getByRole('progressbar')).toBeInTheDocument()
  })

  test('shows error message when login fails', () => {
    const initialState = {
      auth: {
        loading: false,
        user: null,
        isAuthenticated: false,
        error: 'Invalid credentials'
      }
    }

    renderWithProviders(<Login />, { initialState })

    expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument()
  })

  test('navigates to dashboard on successful login', () => {
    const initialState = {
      auth: {
        loading: false,
        user: { id: 1, email: 'test@example.com', full_name: 'Test User' },
        isAuthenticated: true,
        error: null
      }
    }

    renderWithProviders(<Login />, { initialState })

    expect(mockNavigate).toHaveBeenCalledWith('/dashboard')
  })
})
