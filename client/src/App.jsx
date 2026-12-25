import React from 'react'
import { Routes, Route, Navigate } from "react-router-dom";
import Signup from './pages/Signup.jsx'
import Signin from './pages/Signin.jsx'
import Home from './pages/Home.jsx'
import { AuthContext } from './context/AuthContext.jsx'

export const serverUrl = "http://localhost:3000"
const App = () => {
  const { user, loading } = React.useContext(AuthContext)

  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/home" replace /> : <Signin />} />
      <Route path="/signin" element={user ? <Navigate to="/home" replace /> : <Signin />} />
      <Route path="/signup" element={user ? <Navigate to="/home" replace /> : <Signup />} />
      <Route path="/home" element={user ? <Home /> : <Navigate to="/signin" replace />} />
    </Routes>
  )
}

export default App