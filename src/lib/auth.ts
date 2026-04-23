// Sistema de autenticação MOCK (sem Supabase)

interface User {
  id: string
  email: string
}

interface Session {
  user: User
}

class MockAuth {
  private user: User | null = null

  async signIn(email: string, password: string) {
    console.log(`✅ [MOCK AUTH] Login: ${email}`)
    const user: User = {
      id: 'mock-' + Date.now(),
      email,
    }
    this.user = user
    localStorage.setItem('mock_auth_user', JSON.stringify(user))
    return { data: { user }, error: null }
  }

  async signOut() {
    console.log(`✅ [MOCK AUTH] Logout`)
    this.user = null
    localStorage.removeItem('mock_auth_user')
    return { error: null }
  }

  async getSession() {
    const stored = localStorage.getItem('mock_auth_user')
    if (stored) {
      this.user = JSON.parse(stored)
      return {
        data: { session: { user: this.user } },
      }
    }
    return { data: { session: null } }
  }

  onAuthStateChange(callback: any) {
    return {
      data: {
        subscription: {
          unsubscribe: () => {},
        },
      },
    }
  }
}

export const authClient = new MockAuth()
