import { Heart, BookOpen, LogOut, FileText } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export function Sidebar() {
  const location = useLocation()

  const isActive = (path: string) =>
    location.pathname.startsWith(path)
      ? 'bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 border-r-4 border-rose-500'
      : 'text-gray-600 hover:text-rose-600 hover:bg-rose-50'

  return (
    <aside className="w-64 bg-gradient-to-b from-white to-rose-50 border-r border-rose-100 h-screen sticky top-0 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-rose-100">
        <Link to="/dashboard" className="flex items-center gap-3 group">
          <div className="p-2 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl group-hover:shadow-lg transition-shadow">
            <Heart className="w-5 h-5 text-white" fill="currentColor" />
          </div>
          <div>
            <h1 className="font-playfair font-bold text-gray-900">Dra Glenda</h1>
            <p className="text-xs text-rose-600 font-medium">Painel</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <Link
          to="/dashboard/pacientes"
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive('/dashboard/pacientes')}`}
        >
          <Heart className="w-5 h-5" fill="currentColor" />
          <span className="font-medium">Pacientes</span>
        </Link>

        <Link
          to="/dashboard/blog"
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive('/dashboard/blog')}`}
        >
          <BookOpen className="w-5 h-5" />
          <span className="font-medium">Blog</span>
        </Link>
      </nav>

      {/* Sign Out */}
      <div className="p-4 border-t border-rose-100">
        <button className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors w-full">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sair</span>
        </button>
      </div>
    </aside>
  )
}
