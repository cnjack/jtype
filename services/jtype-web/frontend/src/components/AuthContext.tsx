import { createContext, useContext, useState, useRef, useEffect, type ReactNode } from 'react'
import {
  api,
  setToken,
  clearStoredAuth,
  setStoredUsername,
  getStoredToken,
  type AuthResponse,
} from '../api'

interface AuthState {
  user: AuthResponse | null
  currentSession: () => boolean
  loading: boolean
  login: (username: string, password: string) => Promise<void>
  register: (username: string, password: string, email?: string) => Promise<void>
  /** Persist a session obtained out-of-band (e.g. email OTP) and set the user. */
  completeLogin: (res: AuthResponse) => void
  logout: () => void
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthResponse | null>(null)
  const session = useRef("")
  const currentSession = () => !!session.current && session.current === getStoredToken()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function restoreSession() {
      const token = getStoredToken()
      if (!token) {
        clearStoredAuth()
        if (!cancelled) setLoading(false)
        return
      }

      try {
        const currentUser = await api.me()
        if (cancelled || getStoredToken() !== token) return
        session.current = token
        setStoredUsername(currentUser.username)
        setUser(currentUser)
      } catch {
        if (!cancelled && getStoredToken() === token) {
          clearStoredAuth()
          setUser(null)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void restoreSession()

    return () => {
      cancelled = true
    }
  }, [])

  async function login(username: string, password: string) {
    const res = await api.login(username, password)
    completeLogin(res)
  }

  async function register(username: string, password: string, email?: string) {
    const res = await api.register(username, password, undefined, email)
    completeLogin(res)
  }

  function completeLogin(res: AuthResponse) {
    session.current = res.token
    setToken(res.token)
    setStoredUsername(res.username)
    setUser(res)
  }

  function logout() {
    if (currentSession()) clearStoredAuth()
    session.current = ""
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, currentSession, login, register, completeLogin, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
