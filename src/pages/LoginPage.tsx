import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Heart, Eye, EyeOff, ArrowRight, Shield, Zap, Smartphone } from 'lucide-react'
import { auth } from '@/lib/db'
import { toast } from 'sonner'

export function LoginPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data, error } = await auth.signIn(email, password)

      if (error) {
        toast.error((error as any).message || 'Erro ao fazer login')
        console.error('Erro de login:', error)
      } else if (data?.user) {
        toast.success('Login realizado com sucesso!')
        setTimeout(() => {
          navigate('/dashboard')
        }, 500)
      }
    } catch (err: any) {
      toast.error('Erro inesperado ao fazer login')
      console.error('Erro:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-screen flex overflow-hidden bg-white">
      {/* Left Side - Brand & Graphics */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-rose-600 via-pink-600 to-purple-600 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -ml-32 -mb-32" />

        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-3 bg-white/20 group-hover:bg-white/30 rounded-lg transition-all duration-300">
              <Heart className="w-6 h-6 text-white" fill="white" />
            </div>
            <div>
              <p className="font-serif text-2xl font-bold">Dra Glenda Marquez</p>
              <p className="text-sm text-white/80 font-light">Psicoterapia & Bem-estar</p>
            </div>
          </Link>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-serif font-bold leading-tight">
                Bem-vindo ao Seu Painel
              </h1>
              <p className="text-xl text-white/90 font-light leading-relaxed">
                Acesse seu espaço exclusivo para gerenciar avaliações, pacientes e toda sua prática clínica com segurança e eficiência.
              </p>
            </div>

            <div className="space-y-3 pt-4">
              {[
                { Icon: Shield, text: 'Dados 100% protegidos' },
                { Icon: Zap, text: 'Acesso rápido e seguro' },
                { Icon: Smartphone, text: 'Compatível com todos os dispositivos' },
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-white/90">
                  <feature.Icon className="w-5 h-5" strokeWidth={1.5} />
                  <span className="font-light">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="text-white/70 font-light text-sm">
            © 2024 Dra Glenda Marquez. Todos os direitos reservados.
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 md:px-12 py-8 overflow-y-auto">
        <div className="w-full max-w-sm space-y-8">
          {/* Mobile Logo */}
          <Link to="/" className="lg:hidden flex items-center gap-3 group">
            <div className="p-3 bg-gradient-to-br from-rose-600 to-pink-600 rounded-lg">
              <Heart className="w-5 h-5 text-white" fill="white" />
            </div>
            <span className="font-serif text-lg font-bold text-gray-900">Dra Glenda Marquez</span>
          </Link>

          {/* Header */}
          <div className="space-y-2">
            <h2 className="text-4xl font-serif font-bold text-gray-900">
              Entrar na Sua Conta
            </h2>
            <p className="text-gray-600 font-light">
              Entre com suas credenciais para acessar o painel
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent font-light transition-all"
                placeholder="seu@email.com"
                required
                disabled={loading}
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Senha
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent font-light transition-all pr-12"
                  placeholder="••••••••"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-300 text-rose-600 focus:ring-rose-500"
                  disabled={loading}
                />
                <span className="text-gray-600 font-light">Lembrar-me</span>
              </label>
              <a
                href="#"
                className="text-rose-600 hover:text-rose-700 font-semibold transition-colors"
              >
                Esqueceu a senha?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Entrando...
                </>
              ) : (
                <>
                  Entrar no Painel
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white text-gray-500 font-light">Ou</span>
            </div>
          </div>

          {/* Alternative Login */}
          <button
            type="button"
            disabled={loading}
            className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 font-semibold disabled:opacity-50"
          >
            Entrar com Google
          </button>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex gap-3">
            <Smartphone className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
            <p className="text-xs text-blue-800 font-light">
              <strong>Demo:</strong> Use qualquer email e senha para entrar no painel de teste.
            </p>
          </div>

          {/* Footer */}
          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600 font-light">
              Seus dados estão protegidos e seguros por criptografia de nível militar.
            </p>
            <Link to="/" className="inline-block text-rose-600 hover:text-rose-700 font-semibold transition-colors">
              ← Voltar para home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
