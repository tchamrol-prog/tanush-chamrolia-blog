import { createContext, useContext, useEffect, useState } from 'react'

// Demo accounts (there is no real backend for this project).
const USERS = [
  { username: 'tanush', password: 'react123', name: 'Tanush' },
  { username: 'demo', password: 'demo123', name: 'Demo User' },
]

const STORAGE_KEY = 'bytenotes-user'

// 1. Create the context
const AuthContext = createContext(null)

// 2. Provider component that holds the login state for the whole app
export function AuthProvider({ children }) {
  // Load a saved user so a page refresh doesn't log you out
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  // Keep localStorage in sync with the state
  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* storage unavailable – state still works in memory */
    }
  }, [user])

  // Returns { ok: true } or { ok: false, error: '...' }
  function login(username, password) {
    const match = USERS.find(
      (u) => u.username === username.trim().toLowerCase() && u.password === password
    )
    if (!match) return { ok: false, error: 'Incorrect username or password.' }
    setUser({ username: match.username, name: match.name })
    return { ok: true }
  }

  function logout() {
    setUser(null)
  }

  const value = { user, isAuthenticated: !!user, login, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// 3. Custom hook so components can just call useAuth()
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>')
  return context
}
