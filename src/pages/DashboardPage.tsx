import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { auth, db } from '@/lib/db'
import { toast } from 'sonner'
import { Heart, LogOut, Menu, X, Users, BookOpen, Settings } from 'lucide-react'
import type { Profile } from '@/types'
import { BlogEditor } from '@/components/dashboard/BlogEditor'
import { PatientsCRM } from '@/components/dashboard/PatientsCRM'
import { ChangePasswordModal } from '@/components/ChangePasswordModal'

export function DashboardPage() {
  const navigate = useNavigate()
  const [user, setUser] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'crm' | 'blog'>('crm')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const { data } = await auth.getSession()

      if (!data.session) {
        navigate('/login')
        return
      }

      setUser({
        id: data.session.user.id,
        name: 'Dra Glenda Marquez',
        email: data.session.user.email || 'dra@email.com',
        role: 'PSYCHOLOGIST',
        verified: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
    } catch (err) {
      console.error('Erro ao carregar perfil:', err)
      navigate('/login')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await auth.signOut()
      toast.success('Deslogado com sucesso')
      navigate('/')
    } catch (err) {
      toast.error('Erro ao deslogar')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4" />
          <p className="text-gray-600">Carregando painel...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Overlay Mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-gradient-to-b from-gray-900 to-gray-800 transform transition-all duration-300 md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="h-20 flex items-center gap-3 px-6 border-b border-gray-700">
          <div className="p-2 bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg">
            <Heart className="w-6 h-6 text-white" fill="currentColor" />
          </div>
          <div>
            <p className="font-playfair text-lg font-bold text-white">Painel</p>
            <p className="text-xs text-gray-400">Consultório</p>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-6 space-y-2">
          <button
            onClick={() => {
              setActiveTab('crm')
              setSidebarOpen(false)
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'crm'
                ? 'bg-rose-500 text-white shadow-lg'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>CRM Pacientes</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('blog')
              setSidebarOpen(false)
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'blog'
                ? 'bg-rose-500 text-white shadow-lg'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span>Blog</span>
          </button>
        </nav>

        {/* User Profile */}
        <div className="border-t border-gray-700 p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-rose-400 to-pink-400 flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-lg">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="text-sm min-w-0">
              <p className="text-gray-300 text-xs">Conectada como</p>
              <p className="text-white font-medium truncate">{user?.name}</p>
            </div>
          </div>

          <button
            onClick={() => setIsPasswordModalOpen(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 hover:text-blue-300 rounded-lg font-medium transition-colors"
          >
            <Settings className="w-4 h-4" />
            Alterar Senha
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 hover:text-red-300 rounded-lg font-medium transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* TOP BAR */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20">
          <div>
            <h1 className="text-2xl font-playfair font-bold text-gray-900">
              {activeTab === 'crm' ? 'CRM de Pacientes' : 'Blog'}
            </h1>
            <p className="text-sm text-gray-500">
              {activeTab === 'crm' 
                ? 'Gerencie avaliações e pacientes'
                : 'Crie e publique artigos'}
            </p>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {sidebarOpen ? (
              <X className="w-6 h-6 text-gray-900" />
            ) : (
              <Menu className="w-6 h-6 text-gray-900" />
            )}
          </button>
        </header>

        {/* CONTENT */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'crm' && <PatientsCRM />}
            {activeTab === 'blog' && <BlogEditor />}
          </div>
        </main>
      </div>

      {/* Modal de Alterar Senha */}
      {user && (
        <ChangePasswordModal
          isOpen={isPasswordModalOpen}
          onClose={() => setIsPasswordModalOpen(false)}
          userId={user.id}
        />
      )}
    </div>
  )
}
