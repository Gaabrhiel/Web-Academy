
'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useRouter } from 'next/navigation'

interface AuthContextType {
  email: string | null
  login: (email: string) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [email, setEmail] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const storedUser = localStorage.getItem('user')

    if (storedUser) {
      setEmail(storedUser)
    }
  }, [])

  const login = (email: string) => {
    setEmail(email)
    localStorage.setItem('user', email)
    router.push('/')
  }

  const logout = () => {
    setEmail(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ email, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuthContext deve ser utilizado dentro de AuthProvider'
    )
  }

  return context
}
