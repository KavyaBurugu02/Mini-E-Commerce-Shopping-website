import { createContext, useContext, useState, useEffect } from 'react'

// Keys for local storage persistence
const AUTH_STORAGE_KEY = 'mini_ecommerce_user'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // Login state: null = not logged in, string = user email
  const [userEmail, setUserEmail] = useState(() => {
    try {
      return localStorage.getItem(AUTH_STORAGE_KEY) || null
    } catch {
      return null
    }
  })

  // Persist login state to local storage whenever it changes
  useEffect(() => {
    if (userEmail) {
      localStorage.setItem(AUTH_STORAGE_KEY, userEmail)
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }, [userEmail])

  const login = (email) => {
    setUserEmail(email || null)
  }

  const logout = () => {
    setUserEmail(null)
  }

  const value = {
    userEmail,
    isLoggedIn: !!userEmail,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
