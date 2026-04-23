import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navbar } from '@/components';
import { db } from '@/lib/db';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Eye } from 'lucide-react';
export function BlogPage() {
    const navigate = useNavigate();
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const { data } = await db.blog_posts.select({ published: true });
                setPosts((data || []));
            }
            catch (err) {
                console.error('Erro ao carregar posts:', err);
            }
            finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);
    return (_jsxs("div", { className: "min-h-screen bg-white", children: [_jsx(Navbar, {}), _jsxs("div", { className: "max-w-6xl mx-auto px-4 py-20", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs("div", { className: "inline-flex items-center gap-2 bg-rose-100 text-rose-700 px-4 py-2 rounded-full mb-4", children: [_jsx(BookOpen, { className: "w-4 h-4", strokeWidth: 2 }), _jsx("span", { className: "text-sm font-medium", children: "Conte\u00FAdo Educativo" })] }), _jsx("h1", { className: "section-title", children: "Blog de Psicologia" }), _jsx("p", { className: "text-lg text-gray-600 mt-4", children: "Artigos e reflex\u00F5es sobre sa\u00FAde mental e bem-estar" })] }), loading ? (_jsx("div", { className: "text-center py-20", children: _jsx("p", { className: "text-gray-600", children: "Carregando artigos..." }) })) : posts.length === 0 ? (_jsx("div", { className: "text-center py-20", children: _jsx("p", { className: "text-gray-600", children: "Nenhum artigo publicado ainda." }) })) : (_jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: posts.map((post) => (_jsxs("article", { className: "card p-6 hover:shadow-lg transition-shadow cursor-pointer group", onClick: () => navigate(`/blog/${post.slug || post.id}`), children: [post.featured_image && (_jsx("div", { className: "w-full h-48 bg-gradient-to-br from-rose-200 to-pink-200 rounded-xl mb-4 overflow-hidden", children: _jsx("img", { src: post.featured_image, alt: post.title, className: "w-full h-full object-cover group-hover:scale-105 transition-transform" }) })), _jsxs("div", { className: "flex items-center gap-2 mb-3", children: [post.category && (_jsx("span", { className: "text-xs bg-rose-100 text-rose-700 px-3 py-1 rounded-full", children: post.category })), _jsxs("span", { className: "flex items-center gap-1 text-xs text-gray-500", children: [_jsx(Eye, { className: "w-3 h-3", strokeWidth: 2 }), post.views_count, " visualiza\u00E7\u00F5es"] })] }), _jsx("h2", { className: "font-playfair text-xl font-bold text-gray-900 mb-2 group-hover:text-rose-600 transition-colors", children: post.title }), _jsx("p", { className: "text-gray-600 text-sm mb-4 line-clamp-2", children: post.excerpt }), _jsx("div", { className: "flex gap-1 flex-wrap", children: (() => {
                                        try {
                                            const tags = typeof post.tags === 'string' ? JSON.parse(post.tags) : (post.tags || []);
                                            return tags.slice(0, 2).map((tag) => (_jsxs("span", { className: "text-xs text-rose-600", children: ["#", tag] }, tag)));
                                        }
                                        catch {
                                            return null;
                                        }
                                    })() })] }, post.id))) }))] }), _jsx("footer", { className: "bg-gray-900 text-white py-12 mt-20", children: _jsx("div", { className: "max-w-6xl mx-auto px-4 text-center", children: _jsx("p", { className: "text-gray-400", children: "\u00A9 2024 Dra Glenda Marquez. Todos os direitos reservados." }) }) })] }));
}
