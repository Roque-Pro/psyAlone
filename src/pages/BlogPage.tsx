import { Navbar } from '@/components'
import { db } from '@/lib/db'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Eye } from 'lucide-react'
import type { BlogPost } from '@/types'

export function BlogPage() {
  const navigate = useNavigate()
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await db.blog_posts.select({ published: true })
        setPosts((data || []) as BlogPost[])
      } catch (err) {
        console.error('Erro ao carregar posts:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-700 px-4 py-2 rounded-full mb-4">
            <BookOpen className="w-4 h-4" strokeWidth={2} />
            <span className="text-sm font-medium">Conteúdo Educativo</span>
          </div>
          <h1 className="section-title">Blog de Psicologia</h1>
          <p className="text-lg text-gray-600 mt-4">Artigos e reflexões sobre saúde mental e bem-estar</p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <p className="text-gray-600">Carregando artigos...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-600">Nenhum artigo publicado ainda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article key={post.id} className="card p-6 hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => navigate(`/blog/${post.slug || post.id}`)}>
                {post.featured_image && (
                  <div className="w-full h-48 bg-gradient-to-br from-rose-200 to-pink-200 rounded-xl mb-4 overflow-hidden">
                    <img
                      src={post.featured_image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                )}
                <div className="flex items-center gap-2 mb-3">
                  {post.category && (
                    <span className="text-xs bg-rose-100 text-rose-700 px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Eye className="w-3 h-3" strokeWidth={2} />
                    {post.views_count} visualizações
                  </span>
                </div>
                <h2 className="font-playfair text-xl font-bold text-gray-900 mb-2 group-hover:text-rose-600 transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex gap-1 flex-wrap">
                   {(() => {
                     try {
                       const tags = typeof post.tags === 'string' ? JSON.parse(post.tags) : (post.tags || [])
                       return tags.slice(0, 2).map((tag: string) => (
                         <span key={tag} className="text-xs text-rose-600">
                           #{tag}
                         </span>
                       ))
                     } catch {
                       return null
                     }
                   })()}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-400">© 2024 Dra Glenda Marquez. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
