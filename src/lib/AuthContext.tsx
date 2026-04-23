import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { auth } from '@/lib/db'
import type { Profile } from '@/types'

interface AuthContextType {
  user: Profile | null
  loading: boolean
  userId: string | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await auth.getSession()
        
        if (data?.session?.user) {
          setUser({
            id: data.session.user.id,
            name: 'Dra Glenda Marquez',
            email: data.session.user.email || 'dra@email.com',
            role: 'PSYCHOLOGIST',
            verified: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          })
        }
      } catch (err) {
        console.error('Erro ao carregar sessão:', err)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, userId: user?.id || null }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  
  if (context === undefined) {
    // Fallback se contexto não disponível
    return {
      user: null,
      loading: false,
      userId: null,
    }
  }
  
  return context
}
