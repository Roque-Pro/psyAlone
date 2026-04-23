// Mock Database para testar sem Supabase real

interface MockDiagnostic {
  id: string
  name: string
  email?: string
  phone: string
  area: string
  description: string
  status: 'new' | 'contacted' | 'scheduled' | 'completed' | 'converted'
  notes?: string
  psychologist_notes?: string
  created_at: string
  updated_at: string
}

interface MockBlogPost {
  id: string
  title: string
  slug: string
  excerpt?: string
  html_content: string
  featured_image?: string
  category?: string
  tags?: string[]
  published: boolean
  views_count: number
  created_at: string
  updated_at: string
}

const STORAGE_KEY_DIAGNOSTICS = 'mock_diagnostics'
const STORAGE_KEY_BLOG = 'mock_blog_posts'
const STORAGE_KEY_PROFILES = 'mock_profiles'

// Dados iniciais
const initialDiagnostics: MockDiagnostic[] = [
  {
    id: '1',
    name: 'Maria Silva',
    email: 'maria@email.com',
    phone: '(11) 98765-4321',
    area: 'ansiedade',
    description: 'Tenho sentido muita ansiedade no trabalho ultimamente',
    status: 'new',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const initialProfiles = [
  {
    id: 'mock-user-123',
    email: 'dra@email.com',
    name: 'Dra Glenda Marquez',
    role: 'PSYCHOLOGIST',
    verified: true,
  },
]

export const mockDatabase = {
  // Diagnósticos
  getDiagnostics: async () => {
    const data = localStorage.getItem(STORAGE_KEY_DIAGNOSTICS)
    return {
      data: data ? JSON.parse(data) : initialDiagnostics,
      error: null,
    }
  },

  insertDiagnostic: async (diagnostic: Omit<MockDiagnostic, 'id' | 'created_at' | 'updated_at'>) => {
    const diagnostics = JSON.parse(
      localStorage.getItem(STORAGE_KEY_DIAGNOSTICS) || JSON.stringify(initialDiagnostics)
    )
    const newDiagnostic = {
      ...diagnostic,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    diagnostics.push(newDiagnostic)
    localStorage.setItem(STORAGE_KEY_DIAGNOSTICS, JSON.stringify(diagnostics))
    return { data: newDiagnostic, error: null }
  },

  updateDiagnostic: async (id: string, updates: Partial<MockDiagnostic>) => {
    const diagnostics = JSON.parse(
      localStorage.getItem(STORAGE_KEY_DIAGNOSTICS) || JSON.stringify(initialDiagnostics)
    )
    const index = diagnostics.findIndex((d: MockDiagnostic) => d.id === id)
    if (index === -1) return { data: null, error: { message: 'Not found' } }

    diagnostics[index] = {
      ...diagnostics[index],
      ...updates,
      updated_at: new Date().toISOString(),
    }
    localStorage.setItem(STORAGE_KEY_DIAGNOSTICS, JSON.stringify(diagnostics))
    return { data: diagnostics[index], error: null }
  },

  // Blog Posts
  getBlogPosts: async (published?: boolean) => {
    const data = localStorage.getItem(STORAGE_KEY_BLOG)
    const posts = data ? JSON.parse(data) : []
    if (published !== undefined) {
      return {
        data: posts.filter((p: MockBlogPost) => p.published === published),
        error: null,
      }
    }
    return { data: posts, error: null }
  },

  insertBlogPost: async (post: Omit<MockBlogPost, 'id' | 'created_at' | 'updated_at'>) => {
    const posts = JSON.parse(localStorage.getItem(STORAGE_KEY_BLOG) || '[]')
    const newPost = {
      ...post,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    posts.push(newPost)
    localStorage.setItem(STORAGE_KEY_BLOG, JSON.stringify(posts))
    return { data: newPost, error: null }
  },

  // Profiles
  getProfile: async (id: string) => {
    const profiles = JSON.parse(
      localStorage.getItem(STORAGE_KEY_PROFILES) || JSON.stringify(initialProfiles)
    )
    const profile = profiles.find((p: any) => p.id === id)
    return { data: profile, error: profile ? null : { message: 'Not found' } }
  },
}
