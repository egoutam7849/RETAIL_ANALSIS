import React, { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

const STORAGE_KEY = 'prm_auth'

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => readStored())

  const value = useMemo(() => {
    const isAuthenticated = Boolean(session?.access_token)
    return {
      session,
      isAuthenticated,
      login(nextSession) {
        setSession(nextSession)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession))
      },
      logout() {
        setSession(null)
        localStorage.removeItem(STORAGE_KEY)
      },
    }
  }, [session])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

