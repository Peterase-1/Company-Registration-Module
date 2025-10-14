import { Routes, Route, Navigate } from 'react-router-dom'
import { Container } from '@mui/material'
import { useSelector } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Pages
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'
import CompanyRegistration from './pages/CompanyRegistration'
import UpdateCompanyProfile from './pages/UpdateCompanyProfile'
import Success from './pages/Success'
import TestLogin from './pages/TestLogin'
import EmailVerification from './pages/EmailVerification'

// Components
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  const { isAuthenticated } = useSelector((state) => state.auth)

  return (
    <>
      <Container maxWidth="lg">
        <Routes>
          {/* Public Routes */}
          <Route
            path="/login"
            element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />}
          />
          <Route
            path="/register"
            element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />}
          />
          <Route
            path="/test-login"
            element={<TestLogin />}
          />
          <Route
            path="/verify-email"
            element={<EmailVerification />}
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/company-registration"
            element={
              <ProtectedRoute>
                <CompanyRegistration />
              </ProtectedRoute>
            }
          />
          <Route
            path="/update-company-profile"
            element={
              <ProtectedRoute>
                <UpdateCompanyProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/success"
            element={
              <ProtectedRoute>
                <Success />
              </ProtectedRoute>
            }
          />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </Container>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  )
}

export default App
