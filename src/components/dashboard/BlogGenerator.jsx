import { useState } from 'react'
import { Sparkles, Copy, Check, Loader } from 'lucide-react'
import { toast } from 'sonner'

export function BlogGenerator() {
  const [theme, setTheme] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [generatedHtml, setGeneratedHtml] = useState('')
  const [copied, setCopied] = useState(false)

  const generatePost = async (e) => {
    e.preventDefault()

    if (!theme.trim()) {
      toast.error('Digite um tema para o artigo')
      return
    }

    if (!phone.trim()) {
      toast.error('Digite o telefone para contato')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/generate-blog-post`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            theme,
            phone,
            groqKey: import.meta.env.VITE_GROQ_KEY,
          }),
        }
      )

      if (!response.ok) {
        const error = await response.json()
        toast.error(error.error || 'Erro ao gerar post')
        return
      }

      const result = await response.json()
      setGeneratedHtml(result.html)
      toast.success('Post gerado com sucesso!')
    } catch (err) {
      console.error('Erro:', err)
      toast.error('Erro ao gerar post')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedHtml)
    setCopied(true)
    toast.success('Código copiado!')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-8">
      {/* Form Section */}
      <div className="bg-white rounded-2xl border border-gray-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-rose-500 to-pink-500 rounded-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Gerador de Posts com IA</h2>
            <p className="text-sm text-gray-600">Crie artigos otimizados para SEO automaticamente</p>
          </div>
        </div>

        <form onSubmit={generatePost} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Theme */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Tema do Artigo *
              </label>
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="Ex: Como lidar com ansiedade no trabalho"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                disabled={loading}
              />
              <p className="text-xs text-gray-500">
                Descreva o tema que deseja para o artigo
              </p>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Telefone para Contato (WhatsApp) *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ex: 11999999999"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                disabled={loading}
              />
              <p className="text-xs text-gray-500">
                Apenas números. Ex: 55 + DDD + número
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Gerando artigo...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Gerar Artigo
              </>
            )}
          </button>
        </form>
      </div>

      {/* Generated Content Section */}
      {generatedHtml && (
        <div className="space-y-4">
          {/* Preview */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Pré-visualização</h3>
            <div className="border border-gray-200 rounded-xl p-6 overflow-auto max-h-96 bg-gray-50">
              <div dangerouslySetInnerHTML={{ __html: generatedHtml }} />
            </div>
          </div>

          {/* Copy Button */}
          <div className="flex gap-3">
            <button
              onClick={copyToClipboard}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  Copiar Código HTML
                </>
              )}
            </button>
            <button
              onClick={() => {
                setGeneratedHtml('')
                setTheme('')
                setPhone('')
              }}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:border-gray-400 hover:bg-gray-50 font-semibold transition-all"
            >
              Gerar Novo
            </button>
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl">
            <p className="text-sm text-blue-800">
              💡 O código HTML foi gerado com otimizações de SEO, 3 imagens relacionadas ao tema e botões para contato via WhatsApp.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
