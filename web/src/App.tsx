import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
import Auth from './components/Auth'
import Dashboard from './components/Dashboard'
import Settings from './components/Settings'
import ProtectedRoute from './components/ProtectedRoute'

// Layout for Auth pages (centered)
const AuthLayout = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Outlet />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/signin" element={<Auth mode="signin" />} />
        <Route path="/signup" element={<Auth mode="signup" />} />
        <Route path="/forgot" element={<Auth mode="forgot-password" />} />
      </Route>

      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />

      <Route path="/settings" element={
        <ProtectedRoute>
          <Settings />
        </ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/signin" replace />} />
    </Routes>
  )
}

export default App
