import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { User } from '../types'

interface AuthContextValue {
  user: User | null
  login: (username: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const VALID_PASSWORD = '123456'

function getStoredUser(): User | null {
  try {
    const raw = localStorage.getItem('user')
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(getStoredUser)

  const login = useCallback((username: string, password: string): boolean => {
    const name = username.trim()
    if (!name || password !== VALID_PASSWORD) return false
    const u: User = { username: name }
    setUser(u)
    try {
      localStorage.setItem('user', JSON.stringify(u))
    } catch {
      /* bỏ qua */
    }
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    try {
      localStorage.removeItem('user')
    } catch {
      /* bỏ qua */
    }
  }, [])

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth phải được dùng bên trong AuthProvider')
  return ctx
}
