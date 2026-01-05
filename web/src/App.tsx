import { Routes, Route, Navigate } from 'react-router-dom'
import Auth from './components/Auth'
import './App.css'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/signin" element={<Auth mode="signin" />} />
        <Route path="/signup" element={<Auth mode="signup" />} />
        <Route path="/forgot" element={<Auth mode="forgot-password" />} />
        <Route path="*" element={<Navigate to="/signin" replace />} />
      </Routes>
    </div>
  )
}

export default App
