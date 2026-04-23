// Integração com servidor local SQLite

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

interface ApiResponse<T> {
  data?: T
  error?: { message: string } | null
}

// ============ AUTH ============
export const auth = {
  async signIn(
    email: string,
    password: string
  ): Promise<{ data: { user: any } | null; error: any }> {
    console.log('🔐 Login no servidor local...')
    try {
      const response = await fetch(`${API_URL}/auth/signin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const error = await response.json()
        return { data: null, error }
      }

      const result = await response.json()
      if (result.data?.user?.id) {
        localStorage.setItem('_auth_user', JSON.stringify(result.data.user))
      }
      return result
    } catch (error: any) {
      return { data: null, error: { message: error.message } }
    }
  },

  async signOut(): Promise<{ error: any }> {
    localStorage.removeItem('_auth_user')
    return { error: null }
  },

  async getSession(): Promise<{ data: { session: any } }> {
    try {
      const user = localStorage.getItem('_auth_user')
      if (!user) {
        return { data: { session: null } }
      }

      const parsedUser = JSON.parse(user)
      const response = await fetch(`${API_URL}/auth/session`, {
        headers: { 'x-user-id': parsedUser.id },
      })

      if (!response.ok) {
        localStorage.removeItem('_auth_user')
        return { data: { session: null } }
      }

      const result = await response.json()
      return result
    } catch (error) {
      return { data: { session: null } }
    }
  },

  onAuthStateChange(callback: any) {
    // Implementação simplificada
    return { data: { subscription: { unsubscribe: () => {} } } }
  },
}

// ============ DATABASE ============
export const db = {
  diagnostics: {
    async select(filters?: any): Promise<ApiResponse<any[]>> {
      try {
        const params = new URLSearchParams()
        if (filters?.assigned_to) {
          params.append('assigned_to', filters.assigned_to)
        }

        const response = await fetch(
          `${API_URL}/diagnostics${params ? '?' + params : ''}`,
          {
            headers: {
              'Content-Type': 'application/json',
            },
          }
        )

        if (!response.ok) throw new Error('Erro ao buscar diagnósticos')
        return await response.json()
      } catch (error: any) {
        console.error('❌ Erro:', error.message)
        return { data: [], error: { message: error.message } }
      }
    },

    async insert(records: any[]): Promise<ApiResponse<any>> {
      try {
        const record = records[0]
        const response = await fetch(`${API_URL}/diagnostics`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
        })

        if (!response.ok) throw new Error('Erro ao inserir diagnóstico')
        return await response.json()
      } catch (error: any) {
        console.error('❌ Erro:', error.message)
        return { data: null, error: { message: error.message } }
      }
    },

    async update(id: string, updates: any): Promise<ApiResponse<any>> {
      try {
        const response = await fetch(`${API_URL}/diagnostics/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updates),
        })

        if (!response.ok) throw new Error('Erro ao atualizar diagnóstico')
        return await response.json()
      } catch (error: any) {
        console.error('❌ Erro:', error.message)
        return { data: null, error: { message: error.message } }
      }
    },
  },

  blog_posts: {
    async select(filters?: any): Promise<ApiResponse<any[]>> {
      try {
        const params = new URLSearchParams()
        if (filters?.published !== undefined) {
          params.append('published', String(filters.published))
        }

        const response = await fetch(
          `${API_URL}/blog_posts${params ? '?' + params : ''}`,
          {
            headers: {
              'Content-Type': 'application/json',
            },
          }
        )

        if (!response.ok) throw new Error('Erro ao buscar posts')
        return await response.json()
      } catch (error: any) {
        console.error('❌ Erro:', error.message)
        return { data: [], error: { message: error.message } }
      }
    },

    async insert(records: any[]): Promise<ApiResponse<any>> {
      try {
        const record = records[0]
        const response = await fetch(`${API_URL}/blog_posts`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
        })

        if (!response.ok) throw new Error('Erro ao inserir post')
        return await response.json()
      } catch (error: any) {
        console.error('❌ Erro:', error.message)
        return { data: null, error: { message: error.message } }
      }
    },

    async update(id: string, updates: any): Promise<ApiResponse<any>> {
      try {
        const response = await fetch(`${API_URL}/blog_posts/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updates),
        })

        if (!response.ok) throw new Error('Erro ao atualizar post')
        return await response.json()
      } catch (error: any) {
        console.error('❌ Erro:', error.message)
        return { data: null, error: { message: error.message } }
      }
    },

    async delete(id: string): Promise<ApiResponse<any>> {
      try {
        const response = await fetch(`${API_URL}/blog_posts/${id}`, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
        })

        if (!response.ok) throw new Error('Erro ao deletar post')
        return await response.json()
      } catch (error: any) {
        console.error('❌ Erro:', error.message)
        return { data: null, error: { message: error.message } }
      }
    },
  },

  profiles: {
    async select(id: string): Promise<ApiResponse<any>> {
      try {
        const response = await fetch(`${API_URL}/profiles/${id}`, {
          headers: {
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) {
          return {
            data: {
              id,
              name: 'Dra Glenda Marquez',
              email: 'dra@example.com',
              role: 'PSYCHOLOGIST',
            },
            error: null,
          }
        }

        return await response.json()
      } catch (error: any) {
        console.error('❌ Erro:', error.message)
        return {
          data: {
            id,
            name: 'Dra Glenda Marquez',
            email: 'dra@example.com',
            role: 'PSYCHOLOGIST',
          },
          error: null,
        }
      }
    },
  },
}
