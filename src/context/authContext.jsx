/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

// 1. Crear el contexto
export const AuthContext = createContext()

// 2. Crear el custom hook con validación
export function useAuth() {
  const context = useContext(AuthContext)

  if (context === undefined) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider')
  }

  return context
}

// 3. Crear el Provider
export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const login = () => {
    setIsLoggedIn(true)
  }

  const logout = () => {
    setIsLoggedIn(false)
  }

  const value = {
    isLoggedIn,
    login,
    logout,
  }

  return <AuthContext value={value}>{children}</AuthContext>
}
