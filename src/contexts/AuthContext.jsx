import React, { createContext, useContext, useState, useEffect } from 'react'
import { getCurrentUser, isSignedIn } from '../utils/auth'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  // ✅ Initialize with null to avoid hydration mismatch
  const [user, setUser] = useState(null)
  const [signedIn, setSignedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // ✅ Load auth state after component mounts (client-side only)
  useEffect(() => {
    setUser(getCurrentUser())
    setSignedIn(isSignedIn())
    setIsLoading(false)
  }, [])

  const refreshAuth = () => {
    setUser(getCurrentUser())
    setSignedIn(isSignedIn())
  }

  return (
    <AuthContext.Provider value={{ user, signedIn, refreshAuth, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
