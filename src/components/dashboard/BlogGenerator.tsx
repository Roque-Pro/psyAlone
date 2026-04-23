import { useState } from 'react'
import { Sparkles, Copy, Check, Loader, AlertCircle, Zap, Image as ImageIcon, MessageCircle, Lightbulb } from 'lucide-react'
import { toast } from 'sonner'

export function BlogGenerator() {
  const [theme, setTheme] = useState('')
  const [phone, setPhone] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)
  const [generatedHtml, setGeneratedHtml] = useState('')
  const [copied, setCopied] = useState(false)
  const [editMode, setEditMode] = useState(false)

  const validateForm = () => {
    if (!theme.trim()) {
      toast.error('Preencha o tema do artigo')
      return false
    }
    if (!phone.trim()) {
      toast.error('Preencha o telefone para contato')
      return false
    }
    if (!category.trim()) {
      toast.error('Selecione uma categoria')
      return false
    }
    if (!summary.trim()) {
      toast.error('Preencha o resumo do artigo')
      return false
    }
    return true
  }

  const generatePost = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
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
            category,
            summary,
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
      setEditMode(true)
      toast.success('Artigo gerado com sucesso! Agora você pode editar antes de postar.')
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
      {/* Instructions Card */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-green-500 rounded-lg flex-shrink-0">
            <AlertCircle className="w-6 h-6 text-white" />
          </div>
          <div className="space-y-3 flex-1">
            <h3 className="text-lg font-bold text-green-900">Como Funciona?</h3>
            <p className="text-green-800 font-medium mb-3">
              Preencha apenas 4 informações e deixe a IA fazer o resto:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex gap-3">
                <Zap className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-green-900 text-sm">Tema do Artigo</p>
                  <p className="text-sm text-green-700">Qual é o assunto principal?</p>
                </div>
              </div>
              <div className="flex gap-3">
                <MessageCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-green-900 text-sm">Telefone para Contato</p>
                  <p className="text-sm text-green-700">WhatsApp com link automático</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Sparkles className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-green-900 text-sm">Categoria</p>
                  <p className="text-sm text-green-700">Selecione entre as opções</p>
                </div>
              </div>
              <div className="flex gap-3">
                <ImageIcon className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-green-900 text-sm">Resumo</p>
                  <p className="text-sm text-green-700">Breve descrição do conteúdo</p>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-green-200 space-y-2">
              <p className="text-sm text-green-800 font-medium">A IA gerará automaticamente:</p>
              <ul className="text-sm text-green-700 space-y-1">
                <li>✓ Conteúdo completo e otimizado para SEO</li>
                <li>✓ 3 imagens relacionadas ao tema</li>
                <li>✓ Botão com chamada para WhatsApp integrada</li>
                <li>✓ Tudo pronto para editar e publicar</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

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
          {/* Theme */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              📝 Tema do Artigo *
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
              Descreva com clareza o tema principal do seu artigo
            </p>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              ✨ Categoria *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
              disabled={loading}
            >
              <option value="">Selecione uma categoria...</option>
              <option value="ansiedade">Ansiedade e Pânico</option>
              <option value="depressao">Depressão</option>
              <option value="relacionamentos">Relacionamentos</option>
              <option value="autoestima">Autoestima e Confiança</option>
              <option value="estresse">Estresse e Burnout</option>
              <option value="luto">Luto e Perda</option>
              <option value="trauma">Trauma</option>
              <option value="saude-mental">Saúde Mental</option>
            </select>
            <p className="text-xs text-gray-500">
              Escolha a categoria mais relevante para seu artigo
            </p>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              📄 Resumo do Artigo *
            </label>
            <textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Ex: Um guia prático sobre técnicas de respiração e mindfulness para controlar a ansiedade no ambiente corporativo..."
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all resize-none min-h-24"
              disabled={loading}
            />
            <p className="text-xs text-gray-500">
              Resuma em 2-3 frases o que o artigo abordará
            </p>
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              💬 Telefone WhatsApp para Contato *
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ex: 5511999999999"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
              disabled={loading}
            />
            <p className="text-xs text-gray-500">
              Formato: 55 (código país) + DDD + número. O link será adicionado automaticamente
            </p>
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
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex gap-3">
            <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800">
              O código HTML foi gerado com otimizações de SEO, 3 imagens relacionadas ao tema e botões para contato via WhatsApp.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
