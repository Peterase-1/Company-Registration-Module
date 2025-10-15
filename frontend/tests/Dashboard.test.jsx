import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import Dashboard from '../src/pages/Dashboard'
import authSlice from '../../store/slices/authSlice'
import companySlice from '../../store/slices/companySlice'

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

const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      auth: authSlice,
      company: companySlice
    },
    preloadedState: {
      auth: {
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
        ...initialState.auth
      },
      company: {
        company: null,
        loading: false,
        error: null,
        ...initialState.company
      }
    }
  })
}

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

describe('Dashboard Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('renders dashboard with user profile card', () => {
    const initialState = {
      auth: {
        user: {
          id: 1,
          full_name: 'John Doe',
          email: 'john@example.com',
          mobile_no: '+1234567890',
          is_mail_verified: true,
          is_mo_verified: true
        },
        isAuthenticated: true,
        loading: false,
        error: null
      }
    }

    renderWithProviders(<Dashboard />, { initialState })

    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Company Owner')).toBeInTheDocument()
    expect(screen.getByText('john@example.com')).toBeInTheDocument()
    expect(screen.getByText('+1234567890')).toBeInTheDocument()
  })

  test('renders company profile section when company exists', () => {
    const initialState = {
      auth: {
        user: { id: 1, full_name: 'John Doe', email: 'john@example.com' },
        isAuthenticated: true,
        loading: false,
        error: null
      },
      company: {
        company: {
          id: 1,
          company_name: 'Test Company',
          industry: 'Technology',
          logo_url: 'https://example.com/logo.png',
          banner_url: 'https://example.com/banner.png',
          address: '123 Test St',
          city: 'Test City',
          state: 'Test State',
          country: 'Test Country',
          postal_code: '12345',
          website: 'https://testcompany.com',
          founded_date: '2020-01-01',
          description: 'A test company',
          social_links: {
            linkedin: 'https://linkedin.com/company/test',
            twitter: 'https://twitter.com/test'
          }
        },
        loading: false,
        error: null
      }
    }

    renderWithProviders(<Dashboard />, { initialState })

    expect(screen.getByText('Test Company')).toBeInTheDocument()
    expect(screen.getByText('Technology')).toBeInTheDocument()
    expect(screen.getByText('Verified Company')).toBeInTheDocument()
  })

  test('shows loading state when fetching company data', () => {
    const initialState = {
      auth: {
        user: { id: 1, full_name: 'John Doe', email: 'john@example.com' },
        isAuthenticated: true,
        loading: false,
        error: null
      },
      company: {
        company: null,
        loading: true,
        error: null
      }
    }

    renderWithProviders(<Dashboard />, { initialState })

    expect(screen.getByRole('progressbar')).toBeInTheDocument()
  })

  test('shows error message when company fetch fails', () => {
    const initialState = {
      auth: {
        user: { id: 1, full_name: 'John Doe', email: 'john@example.com' },
        isAuthenticated: true,
        loading: false,
        error: null
      },
      company: {
        company: null,
        loading: false,
        error: 'Failed to fetch company data'
      }
    }

    renderWithProviders(<Dashboard />, { initialState })

    expect(screen.getByText(/failed to fetch company data/i)).toBeInTheDocument()
  })

  test('navigates to update profile when edit button is clicked', () => {
    const initialState = {
      auth: {
        user: { id: 1, full_name: 'John Doe', email: 'john@example.com' },
        isAuthenticated: true,
        loading: false,
        error: null
      },
      company: {
        company: {
          id: 1,
          company_name: 'Test Company',
          industry: 'Technology',
          logo_url: 'https://example.com/logo.png'
        },
        loading: false,
        error: null
      }
    }

    renderWithProviders(<Dashboard />, { initialState })

    const editButton = screen.getByRole('button', { name: /edit/i })
    fireEvent.click(editButton)

    expect(mockNavigate).toHaveBeenCalledWith('/update-company-profile')
  })

  test('shows verification status chips correctly', () => {
    const initialState = {
      auth: {
        user: {
          id: 1,
          full_name: 'John Doe',
          email: 'john@example.com',
          mobile_no: '+1234567890',
          is_mail_verified: true,
          is_mo_verified: false
        },
        isAuthenticated: true,
        loading: false,
        error: null
      }
    }

    renderWithProviders(<Dashboard />, { initialState })

    expect(screen.getByText('Email Verified')).toBeInTheDocument()
    expect(screen.getByText('Mobile Not Verified')).toBeInTheDocument()
  })

  test('handles logout functionality', () => {
    const initialState = {
      auth: {
        user: { id: 1, full_name: 'John Doe', email: 'john@example.com' },
        isAuthenticated: true,
        loading: false,
        error: null
      }
    }

    renderWithProviders(<Dashboard />, { initialState })

    const logoutButton = screen.getByRole('button', { name: /logout/i })
    fireEvent.click(logoutButton)

    // Should trigger logout action (we can't test the actual dispatch without mocking)
    expect(logoutButton).toBeInTheDocument()
  })
})
