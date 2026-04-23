import { Link } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'

export function Navbar() {
  return (
    <nav className="backdrop-blur-md bg-white/80 border-b border-brand-100 sticky top-0 z-50 shadow-soft">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="p-2 bg-gradient-brand rounded-xl group-hover:shadow-glow transition-all duration-300">
            <Heart className="w-5 h-5 text-white" fill="white" />
          </div>
          <span className="font-display text-xl font-bold text-gray-900">Dra Glenda Marquez</span>
        </Link>

        <div className="hidden md:flex items-center gap-12">
          <a href="/#sobre" className="text-gray-600 hover:text-brand-600 font-medium transition-colors duration-300">
            Sobre
          </a>
          <Link to="/blog" className="text-gray-600 hover:text-brand-600 font-medium transition-colors duration-300">
            Blog
          </Link>
          
          <div className="flex items-center gap-3 ml-4 pl-4 border-l border-brand-200">
            <Link to="/login" className="px-6 py-2.5 text-gray-700 font-semibold hover:text-brand-600 transition-colors duration-300">
              Entrar
            </Link>
            
            <Link to="/avaliacao" className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm">
              Avaliação
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Link to="/avaliacao" className="btn-primary px-4 py-2 text-sm">
            Avaliação
          </Link>
        </div>
      </div>
    </nav>
  )
}
