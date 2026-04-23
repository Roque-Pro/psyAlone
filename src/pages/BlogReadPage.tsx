import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { db } from '@/lib/db'
import { toast } from 'sonner'
import { ArrowLeft, Eye, Share2 } from 'lucide-react'
import type { BlogPost } from '@/types'

export function BlogReadPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPost()
  }, [slug])

  const loadPost = async () => {
    try {
      setLoading(true)
      const { data } = await db.blog_posts.select()
      const posts = (data || []) as BlogPost[]
      const foundPost = posts.find(p => p.slug === slug)
      
      if (foundPost) {
        setPost(foundPost)
        // Increment views
        await db.blog_posts.update(foundPost.id, {
          views_count: (foundPost.views_count || 0) + 1
        })
      } else {
        toast.error('Post não encontrado')
        navigate('/blog')
      }
    } catch (err) {
      console.error('Erro ao carregar post:', err)
      toast.error('Erro ao carregar post')
      navigate('/blog')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500" />
      </div>
    )
  }

  if (!post) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500">Post não encontrado</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6 flex items-center justify-between">
          <button
            onClick={() => navigate('/blog')}
            className="flex items-center gap-2 text-rose-600 hover:text-rose-700 font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {post.views_count} visualizações
            </span>
            <span>{new Date(post.created_at).toLocaleDateString('pt-BR')}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Title */}
        <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
          {post.title}
        </h1>

        {/* Meta Info */}
        <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-200">
          {post.category && (
            <span className="px-4 py-2 bg-rose-100 text-rose-700 rounded-full text-sm font-semibold">
              {post.category}
            </span>
          )}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.slice(0, 3).map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Featured Image */}
        {post.featured_image && (
          <div className="mb-12 rounded-2xl overflow-hidden shadow-lg">
            <img
              src={post.featured_image}
              alt={post.title}
              className="w-full h-96 object-cover"
            />
          </div>
        )}

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-xl text-gray-600 mb-8 leading-relaxed italic">
            {post.excerpt}
          </p>
        )}

        {/* Content */}
        <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-rose-600 prose-a:hover:text-rose-700 prose-strong:text-gray-900">
          <div 
            dangerouslySetInnerHTML={{ __html: post.html_content }}
            className="text-gray-700 leading-relaxed"
          />
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">
                Publicado em {new Date(post.created_at).toLocaleDateString('pt-BR', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <button
              onClick={() => {
                navigator.share({
                  title: post.title,
                  text: post.excerpt || post.title,
                  url: window.location.href,
                }).catch(() => {
                  navigator.clipboard.writeText(window.location.href)
                  toast.success('Link copiado!')
                })
              }}
              className="flex items-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Compartilhar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
