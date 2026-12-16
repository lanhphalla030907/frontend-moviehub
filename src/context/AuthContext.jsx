import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/auth.service'
import { clearAccessToken, refreshAccessToken, setAccessToken } from '../services/api'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  const refreshSession = useCallback(async () => {
    const token = await refreshAccessToken()
    if (!token) return null
    const currentUser = await authService.getMe()
    setUser(currentUser)
    return currentUser
  }, [])

  useEffect(() => {
    refreshSession().catch(() => clearAccessToken()).finally(() => setIsLoading(false))
  }, [refreshSession])

  const login = useCallback(async (credentials) => {
    const data = await authService.login(credentials)
    setAccessToken(data.accessToken)
    setUser(data.user)
    return data.user
  }, [])

  const logout = useCallback(async () => {
    try { await authService.logout() } finally {
      clearAccessToken()
      setUser(null)
    }
  }, [])

  const value = useMemo(() => ({ user, isLoading, isAuthenticated: Boolean(user), login, logout, setUser }), [user, isLoading, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
