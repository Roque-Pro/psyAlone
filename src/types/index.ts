export type RoleType = 'PSYCHOLOGIST' | 'PATIENT' | 'ADMIN'
export type Gender = 'M' | 'F' | 'O'
export type PatientStatus = 'ATIVO' | 'INATIVO' | 'PAUSADO'
export type DiagnosticStatus = 'new' | 'contacted' | 'scheduled' | 'completed' | 'converted'

export interface Profile {
  id: string
  email: string
  name: string
  role: RoleType
  avatar_url?: string
  phone?: string
  bio?: string
  crp?: string
  specialties?: string[]
  verified: boolean
  created_at: string
  updated_at: string
}

export interface Diagnostic {
  id: string
  name: string
  email?: string
  phone: string
  area: string
  description: string
  status: DiagnosticStatus
  notes?: string
  psychologist_notes?: string
  acolhimento?: string
  assigned_to?: string
  created_at: string
  updated_at: string
}

export interface BlogPost {
  id: string
  psychologist_id?: string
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
