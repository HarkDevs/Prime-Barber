import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { storage } from '../utils/storage'

const AuthContext = createContext(null)

const ADMIN_CREDENTIALS = {
  username: 'onlyadmin',
  password: '0000',
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const session = storage.get('pb_admin_session')
    if (session?.authenticated === true) {
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const login = useCallback((username, password) => {
    if (
      username === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password
    ) {
      storage.set('pb_admin_session', {
        authenticated: true,
        loginAt: new Date().toISOString(),
      })
      setIsAuthenticated(true)
      return { success: true }
    }
    return { success: false, error: "Login yoki parol noto'g'ri" }
  }, [])

  const logout = useCallback(() => {
    storage.remove('pb_admin_session')
    setIsAuthenticated(false)
  }, [])

  return (
    <AuthContext.Provider value={{ isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}