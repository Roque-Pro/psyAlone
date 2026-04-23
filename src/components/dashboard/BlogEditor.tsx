import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { db } from '@/lib/db'
import { toast } from 'sonner'
import { Eye, Save, Upload, X, Trash2, Edit2, Sparkles, Loader, Copy, Check, ExternalLink, FileText, Lightbulb, AlertCircle, Zap, Image as ImageIcon, MessageCircle } from 'lucide-react'
import type { BlogPost } from '@/types'

export function BlogEditor() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [category, setCategory] = useState('')
  const [htmlContent, setHtmlContent] = useState('')
  const [featuredImage, setFeaturedImage] = useState('')
  const [tags, setTags] = useState('')
  const [published, setPublished] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [postsLoading, setPostsLoading] = useState(true)
  const [tab, setTab] = useState<'editor' | 'list'>('editor')
  
  // AI Generator fields
  const [theme, setTheme] = useState('')
  const [phone, setPhone] = useState('')
  const [aiCategory, setAiCategory] = useState('')
  const [aiSummary, setAiSummary] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [generatedHtml, setGeneratedHtml] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    try {
      setPostsLoading(true)
      const { data } = await db.blog_posts.select()
      setPosts((data || []) as BlogPost[])
    } catch (err) {
      console.error('Erro ao carregar posts:', err)
      toast.error('Erro ao carregar posts')
    } finally {
      setPostsLoading(false)
    }
  }

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .trim()
  }

  const fixImageUrl = (url: string): string => {
    // Se for URL dinâmica do Unsplash (source.unsplash.com), converter para URL estática funcional
    if (url.includes('source.unsplash.com')) {
      return 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0'
    }
    return url
  }

  const getThemeBasedImages = (themeText: string): string[] => {
    const themeLower = themeText.toLowerCase()
    
    // Mapa ROBUSTO de palavras-chave para 3 imagens REAIS e diferentes relacionadas ao tema
    const imageMap: { [key: string]: string[] } = {
      // Ansiedade e estresse
      'ansiedade|estresse|medo|pânico|nervoso|tensão': [
        'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Mulher meditando
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Respiração consciente
        'https://images.unsplash.com/photo-1544367567-0d6fcffe7ef1?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Mulher serena na natureza
      ],
      // Depressão e tristeza
      'depressão|tristeza|melancolia|luto|desânimo': [
        'https://images.unsplash.com/photo-1512862532989-03ca4260ed97?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Apoio emocional
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a5?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Suporte terapêutico
        'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Sessão terapêutica
      ],
      // Relacionamentos e família
      'relacionamento|amor|casal|família|amizade|divórcio|separação': [
        'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Casal feliz
        'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Abraço afetuoso
        'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Familia unida
      ],
      // Autoestima e confiança
      'autoestima|confiança|autoimagem|autoconfiança|valor próprio': [
        'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Mulher empoderada
        'https://images.unsplash.com/photo-1516321318423-f06f70674e90?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Força interior
        'https://images.unsplash.com/photo-1552168324-d612d77725e3?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Autoaceitação
      ],
      // Sono e descanso
      'sono|insônia|cansaço|fadiga|descanso|repouso|dorminhoco': [
        'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Sono profundo
        'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Relaxamento noturno
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Descanso restaurador
      ],
      // Trabalho e carreira
      'trabalho|profissional|carreira|burnout|produtividade|emprego': [
        'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Foco profissional
        'https://images.unsplash.com/photo-1500598694092-704cbdf68539?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Crescimento profissional
        'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Determinação no trabalho
      ],
      // Meditação e mindfulness
      'meditação|mindfulness|contemplação|atenção plena|presente': [
        'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Meditação profunda
        'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Paz interior
        'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Serenidade
      ],
      // Exercício e movimento
      'exercício|movimento|corpo|atividade física|yoga|fitness|esporte': [
        'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Exercício aeróbico
        'https://images.unsplash.com/photo-1523241744789-ec6f18ce34df?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Movimento corporal
        'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Yoga
      ],
      // Saúde mental geral
      'saúde mental|bem-estar|psicologia|terapia|mental': [
        'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Apoio terapêutico
        'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Bem-estar
        'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0', // Saúde integral
      ],
    }
    
    // Procurar por palavras-chave no tema
    for (const [keywords, images] of Object.entries(imageMap)) {
      const keywordsList = keywords.split('|')
      if (keywordsList.some(keyword => themeLower.includes(keyword))) {
        return images
      }
    }
    
    // Imagens padrão DIVERSAS se nenhuma categoria encaixar
    return [
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0',
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0',
    ]
  }

  const fixAllImagesInHtml = (html: string): string => {
    // Obter imagens relevantes baseado no tema
    const themeBasedImages = getThemeBasedImages(theme)
    
    let imageIndex = 0
    
    // Substituir todas as URLs inválidas de imagem
    return html.replace(/<img([^>]+)src=["']([^"']+)["']([^>]*)>/gi, (match, before, src, after) => {
      // Se for URL dinâmica do Unsplash ou vazia, usar uma imagem temática
      if (src.includes('source.unsplash.com') || !src.trim()) {
        const validUrl = themeBasedImages[imageIndex % themeBasedImages.length]
        imageIndex++
        return `<img${before}src="${validUrl}"${after}>`
      }
      return match
    })
  }

  const extractFirstImage = (html: string): string => {
    const imgMatch = html.match(/<img[^>]+src=["']([^"']+)["']/i)
    let url = imgMatch ? imgMatch[1] : ''
    
    // Corrigir URLs inválidas
    url = fixImageUrl(url)
    
    console.log('🖼️ Primeira imagem extraída:', url)
    console.log('📄 HTML recebido tem', html.length, 'caracteres')
    return url
  }

  const extractSummary = (html: string): string => {
    // Remove all HTML tags
    const textContent = html.replace(/<[^>]*>/g, '')
    // Get first 160 characters (typical excerpt length)
    const summary = textContent.trim().substring(0, 160)
    // Add ellipsis if there's more text
    return summary.length < textContent.length ? summary + '...' : summary
  }

  const generateSmartTags = (theme: string): string => {
    // Psychology-related tags based on theme
    const commonTags = ['psicologia', 'saúde mental', 'bem-estar', 'desenvolvimento pessoal']
    
    // Extract key words from theme
    const themeWords = theme.toLowerCase()
      .split(/\s+/)
      .filter(word => word.length > 3)
      .slice(0, 3)
    
    // Combine theme words with common psychology tags
    const allTags = [...themeWords, ...commonTags.slice(0, 2)]
    
    // Remove duplicates and return
    return [...new Set(allTags)].slice(0, 5).join(', ')
  }

  const generatePost = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!theme.trim()) {
      toast.error('Preencha o tema do artigo')
      return
    }

    if (!aiCategory.trim()) {
      toast.error('Selecione uma categoria')
      return
    }

    if (!aiSummary.trim()) {
      toast.error('Preencha o resumo do artigo')
      return
    }

    if (!phone.trim()) {
      toast.error('Preencha o telefone para contato')
      return
    }

    setAiLoading(true)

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
            category: aiCategory,
            summary: aiSummary,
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
      
      // Corrigir todas as imagens no HTML antes de usar
      const fixedHtml = fixAllImagesInHtml(result.html)
      setGeneratedHtml(fixedHtml)
      
      console.log('✅ HTML Completo recebido:', fixedHtml.substring(0, 500))
      
      // Extract first image from HTML
      const firstImage = extractFirstImage(fixedHtml)
      
      // Generate smart tags
      const smartTags = generateSmartTags(theme)
      
      // Extract summary from HTML
      const summary = extractSummary(fixedHtml)
      
      console.log('📸 Imagem extraída:', firstImage)
      console.log('🏷️ Tags geradas:', smartTags)
      console.log('📝 Resumo:', summary)
      
      // Auto-fill fields from the theme
      setTitle(theme)
      setExcerpt('')  // Deixar vazio para usuário preencher
      setCategory('')
      setHtmlContent(fixedHtml)
      setFeaturedImage(firstImage)
      setTags(smartTags)
      
      console.log('✨ Tudo preenchido. Featured image agora é:', firstImage)
      
      toast.success('Post gerado com sucesso! Agora preencha o resumo e revise os dados.')
    } catch (err) {
      console.error('Erro:', err)
      toast.error('Erro ao gerar post')
    } finally {
      setAiLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedHtml)
    setCopied(true)
    toast.success('Código copiado!')
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDeletePost = async (postId: string) => {
    if (!confirm('Tem certeza que deseja deletar este post? Esta ação não pode ser desfeita.')) {
      return
    }

    try {
      setLoading(true)
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/blog_posts/${postId}`,
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )

      if (!response.ok) {
        toast.error('Erro ao deletar post')
        return
      }

      toast.success('Post deletado com sucesso')
      loadPosts()
    } catch (err) {
      console.error('Erro ao deletar:', err)
      toast.error('Erro ao deletar post')
    } finally {
      setLoading(false)
    }
  }

  const handlePublish = async () => {
    if (!title.trim()) {
      toast.error('Título é obrigatório')
      return
    }
    if (!excerpt.trim()) {
      toast.error('Resumo é obrigatório - escreva uma descrição atrativa para o post')
      return
    }
    if (excerpt.length < 20) {
      toast.error('Resumo deve ter pelo menos 20 caracteres')
      return
    }
    if (!category.trim()) {
      toast.error('Categoria é obrigatória - selecione uma categoria para o post')
      return
    }
    if (!htmlContent.trim()) {
      toast.error('Conteúdo é obrigatório')
      return
    }

    setLoading(true)

    try {
      const slug = generateSlug(title)
      const tagArray = tags
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0)

      await db.blog_posts.insert([
        {
          title,
          slug,
          excerpt: excerpt || null,
          html_content: htmlContent,
          featured_image: featuredImage || null,
          category: category || null,
          tags: tagArray.length > 0 ? tagArray : null,
          published,
          views_count: 0,
        },
      ])

      toast.success(
        published
          ? '✨ Post publicado! Já está no seu blog!'
          : '✓ Post salvo como rascunho'
      )

      setTitle('')
      setExcerpt('')
      setCategory('')
      setHtmlContent('')
      setFeaturedImage('')
      setTags('')
      setPublished(false)
      loadPosts()
    } catch (err) {
      toast.error('Erro ao publicar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setTab('editor')}
          className={`px-6 py-3 font-semibold transition-all border-b-2 flex items-center gap-2 ${
            tab === 'editor'
              ? 'border-rose-600 text-rose-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Post IA
        </button>
        <button
          onClick={() => setTab('list')}
          className={`px-6 py-3 font-semibold transition-all border-b-2 ${
            tab === 'list'
              ? 'border-rose-600 text-rose-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          Meus Posts ({posts.length})
        </button>
      </div>

      {/* Editor Tab */}
      {tab === 'editor' && (
        <div className="space-y-6">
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

           {/* AI Generator Form */}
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
                    Tema do Artigo <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    placeholder="Ex: Como lidar com ansiedade no trabalho"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                    disabled={aiLoading}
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
                    disabled={aiLoading}
                  />
                  <p className="text-xs text-gray-500">
                    Apenas números. Ex: 55 + DDD + número
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={aiLoading}
                className="w-full px-6 py-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {aiLoading ? (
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

          {/* Info Box */}
          {generatedHtml && (
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl">
              <p className="text-sm text-blue-800">
                💡 O código HTML foi gerado com otimizações de SEO, 3 imagens relacionadas ao tema e botões para contato via WhatsApp.
              </p>
            </div>
          )}

          {/* Editor Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Editor */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title */}
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Título do Post <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: Como lidar com ansiedade"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 text-lg"
                />
                <p className="text-xs text-gray-500 mt-2">
                  Slug: <code className="bg-gray-100 px-2 py-1 rounded text-gray-700">{generateSlug(title) || 'seu-titulo'}</code>
                </p>
              </div>

              {/* Featured Image */}
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Imagem de Destaque</label>
                <input
                  type="url"
                  value={featuredImage}
                  onChange={(e) => setFeaturedImage(e.target.value)}
                  placeholder="https://exemplo.com/imagem.jpg"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 mb-4"
                />
                {featuredImage && (
                  <div className="relative rounded-lg overflow-hidden h-48 bg-gray-100 border border-gray-200">
                    <img
                      src={featuredImage}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={() => toast.error('Erro ao carregar imagem')}
                    />
                  </div>
                )}
              </div>

              {/* Meta */}
              <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Categoria <span className="text-red-500">*</span></label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    >
                      <option value="">Selecione uma categoria</option>
                      <option value="Ansiedade">Ansiedade</option>
                      <option value="Depressão">Depressão</option>
                      <option value="Relacionamentos">Relacionamentos</option>
                      <option value="Autoestima">Autoestima</option>
                      <option value="Estresse">Estresse</option>
                      <option value="Dicas">Dicas</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Tags</label>
                    <input
                      type="text"
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                      placeholder="saúde, bem-estar, psicologia"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Resumo <span className="text-red-500">*</span></label>
                  <textarea
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Escreva um resumo atrativo do post (mínimo 20 caracteres)"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 resize-none"
                    rows={3}
                    maxLength={200}
                  />
                  <p className="text-xs text-gray-500 mt-1">{excerpt.length}/200 caracteres {excerpt.length < 20 ? <span className="text-red-500 ml-2">(mínimo 20)</span> : ''}</p>
                </div>
              </div>

              {/* HTML Editor */}
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-sm font-semibold text-gray-700">Conteúdo HTML *</label>
                  <button
                    type="button"
                    onClick={() => setShowPreview(!showPreview)}
                    className="flex items-center gap-2 text-sm text-rose-600 hover:text-rose-700 font-medium"
                  >
                    <Eye className="w-4 h-4" />
                    {showPreview ? 'Editar' : 'Pré-visualizar'}
                  </button>
                </div>

                {showPreview ? (
                  <div 
                    className="min-h-96 p-6 bg-gray-50 rounded-lg border border-gray-200 prose prose-sm max-w-none text-gray-900"
                    dangerouslySetInnerHTML={{ __html: htmlContent }}
                  />
                ) : (
                  <textarea
                    value={htmlContent}
                    onChange={(e) => setHtmlContent(e.target.value)}
                    placeholder={`<h2>Título da Seção</h2>
<p>Seu conteúdo aqui...</p>
<p>Use tags HTML simples.</p>`}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 font-mono text-sm resize-none"
                    style={{ minHeight: '400px' }}
                  />
                )}

                <div className="bg-blue-50 p-3 rounded-lg border border-blue-200 mt-4">
                  <p className="text-xs text-blue-800">
                    💡 Use: &lt;p&gt;, &lt;h2&gt;, &lt;h3&gt;, &lt;strong&gt;, &lt;em&gt;, &lt;ul&gt;, &lt;ol&gt;, &lt;li&gt;
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Publish */}
              <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900">Publicação</h3>

                <label className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  !published ? 'border-gray-300 bg-gray-50' : 'border-gray-200'
                }`}>
                  <input
                    type="radio"
                    checked={!published}
                    onChange={() => setPublished(false)}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Rascunho</p>
                    <p className="text-xs text-gray-600">Salvar sem publicar</p>
                  </div>
                </label>

                <label className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  published ? 'border-rose-400 bg-rose-50' : 'border-gray-200'
                }`}>
                  <input
                    type="radio"
                    checked={published}
                    onChange={() => setPublished(true)}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="font-medium text-rose-900 text-sm">Publicar</p>
                    <p className="text-xs text-rose-700">Aparece no blog agora</p>
                  </div>
                </label>

                <button
                  onClick={handlePublish}
                  disabled={loading}
                  className="w-full px-4 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  {loading ? 'Processando...' : published ? 'Publicar' : 'Salvar'}
                </button>
              </div>

              {/* Preview */}
              <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-4">
                <h3 className="font-semibold text-gray-900 text-sm">Pré-visualização</h3>

                {featuredImage && (
                  <div className="rounded-lg overflow-hidden h-32 bg-gray-100 border border-gray-200">
                    <img src={featuredImage} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}

                <div>
                  <h4 className="font-semibold text-gray-900 text-sm line-clamp-2">
                    {title || 'Título do seu post'}
                  </h4>
                  <p className="text-xs text-gray-600 mt-2 line-clamp-2">
                    {excerpt || 'Seu resumo aparecerá aqui...'}
                  </p>
                </div>

                {category && (
                  <span className="inline-block px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-medium">
                    {category}
                  </span>
                )}
              </div>

              {/* Tips */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-200 space-y-3">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-purple-600" />
                  <h3 className="font-semibold text-gray-900 text-sm">Dicas</h3>
                </div>
                <ul className="text-xs text-gray-700 space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Título claro e envolvente</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Imagem atrativa</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Resumo descritivo</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Conteúdo bem estruturado</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Tags relevantes</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* List Tab */}
      {tab === 'list' && (
        <div className="space-y-4">
          {postsLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500" />
            </div>
          ) : posts.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl border border-gray-200 text-center">
              <p className="text-gray-500 font-light">Nenhum post criado ainda</p>
            </div>
          ) : (
            <div className="space-y-3">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-medium transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 truncate">{post.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                          post.published
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {post.published ? '📖 Publicado' : '📝 Rascunho'}
                        </span>
                      </div>

                      {post.category && (
                        <span className="text-xs bg-rose-100 text-rose-700 px-3 py-1 rounded-full inline-block mb-2">
                          {post.category}
                        </span>
                      )}

                      <p className="text-gray-600 text-sm font-light mb-2">{post.excerpt}</p>

                      <div className="flex items-center gap-4 text-xs text-gray-500 font-light">
                        <span>👁️ {post.views_count} visualizações</span>
                        <span>{new Date(post.created_at).toLocaleDateString('pt-BR')}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => navigate(`/blog/${post.slug}`)}
                        className="p-2 text-gray-600 hover:bg-green-50 hover:text-green-600 rounded-lg transition-all"
                        title="Visualizar"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => {
                          setTitle(post.title)
                          setExcerpt(post.excerpt || '')
                          setCategory(post.category || '')
                          setHtmlContent(post.html_content)
                          setFeaturedImage(post.featured_image || '')
                          setTags(post.tags?.join(', ') || '')
                          setPublished(post.published)
                          setTab('editor')
                          toast.info('Post carregado para edição')
                        }}
                        className="p-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all"
                        title="Editar"
                      >
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        disabled={loading}
                        className="p-2 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all disabled:opacity-50"
                        title="Deletar"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
