import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navbar } from '@/components';
import { db } from '@/lib/db';
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
export function BlogPostPage() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    console.log('🔍 BlogPostPage montado com slug:', slug);
    useEffect(() => {
        const fetchPost = async () => {
            try {
                console.log('📚 Buscando posts...');
                const { data: posts } = await db.blog_posts.select();
                console.log('📚 Posts recebidos:', posts);
                const found = (posts || []).find((p) => p.slug === slug || p.id === slug);
                console.log('🎯 Post encontrado?', found);
                if (!found) {
                    console.warn('Post não encontrado para slug:', slug);
                }
                else {
                    // Increment views
                    try {
                        const newViews = (found.views_count || 0) + 1;
                        await db.blog_posts.update(found.id, { views_count: newViews });
                        // Update local state with new views count
                        setPost({ ...found, views_count: newViews });
                    }
                    catch (err) {
                        console.error('Erro ao atualizar visualizações:', err);
                        setPost(found);
                    }
                    return;
                }
                setPost(found || null);
            }
            catch (err) {
                console.error('Erro ao carregar post:', err);
            }
            finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [slug]);
    if (loading) {
        return (_jsxs("div", { className: "min-h-screen bg-white", children: [_jsx(Navbar, {}), _jsx("div", { className: "flex items-center justify-center min-h-[calc(100vh-80px)]", children: _jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500" }) })] }));
    }
    const fixImageUrl = (url) => {
        // Se for URL dinâmica do Unsplash (source.unsplash.com), converter para URL estática funcional
        if (url.includes('source.unsplash.com')) {
            return 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0';
        }
        return url;
    };
    if (!post) {
        return (_jsxs("div", { className: "min-h-screen bg-white", children: [_jsx(Navbar, {}), _jsxs("div", { className: "max-w-3xl mx-auto px-4 py-20 text-center", children: [_jsx("h1", { className: "text-3xl font-bold text-gray-900 mb-4", children: "Artigo n\u00E3o encontrado" }), _jsxs("button", { onClick: () => navigate('/blog'), className: "inline-flex items-center gap-2 text-rose-600 hover:text-rose-700 font-medium", children: [_jsx(ArrowLeft, { className: "w-4 h-4" }), "Voltar ao blog"] })] })] }));
    }
    let tags = [];
    try {
        tags = typeof post.tags === 'string' ? JSON.parse(post.tags) : (post.tags || []);
    }
    catch (e) {
        console.error('Erro ao parsear tags:', e);
        tags = [];
    }
    return (_jsxs("div", { className: "min-h-screen bg-white", children: [_jsx(Navbar, {}), _jsxs("article", { className: "max-w-3xl mx-auto px-4 py-12", children: [_jsxs("button", { onClick: () => navigate('/blog'), className: "inline-flex items-center gap-2 text-rose-600 hover:text-rose-700 font-medium mb-8", children: [_jsx(ArrowLeft, { className: "w-4 h-4" }), "Voltar ao blog"] }), post.featured_image && (_jsx("div", { className: "w-full h-96 rounded-xl overflow-hidden mb-8", children: _jsx("img", { src: fixImageUrl(post.featured_image), alt: post.title, className: "w-full h-full object-cover" }) })), _jsxs("div", { className: "flex items-center gap-4 mb-6", children: [post.category && (_jsx("span", { className: "text-sm bg-rose-100 text-rose-700 px-4 py-2 rounded-full", children: post.category })), _jsxs("span", { className: "text-sm text-gray-500", children: ["\uD83D\uDC41\uFE0F ", post.views_count, " visualiza\u00E7\u00F5es"] })] }), _jsx("h1", { className: "font-playfair text-5xl font-bold text-gray-900 mb-4", children: post.title }), post.excerpt && (_jsx("p", { className: "text-xl text-gray-600 mb-8 leading-relaxed", children: post.excerpt })), _jsx("div", { className: "flex gap-2 flex-wrap mb-12 pb-8 border-b border-gray-200", children: tags.map((tag) => (_jsxs("span", { className: "text-sm text-rose-600 bg-rose-50 px-3 py-1 rounded-full", children: ["#", tag] }, tag))) }), _jsx("div", { className: "prose prose-lg max-w-none", children: post.html_content ? (_jsx("div", { dangerouslySetInnerHTML: { __html: post.html_content } })) : (_jsx("p", { className: "text-gray-600 leading-relaxed", children: post.excerpt })) }), _jsx("div", { className: "mt-16 pt-8 border-t border-gray-200", children: _jsxs("button", { onClick: () => navigate('/blog'), className: "inline-flex items-center gap-2 text-rose-600 hover:text-rose-700 font-medium", children: [_jsx(ArrowLeft, { className: "w-4 h-4" }), "Voltar ao blog"] }) })] }), _jsx("footer", { className: "bg-gray-900 text-white py-12 mt-20", children: _jsx("div", { className: "max-w-6xl mx-auto px-4 text-center", children: _jsx("p", { className: "text-gray-400", children: "\u00A9 2024 Dra Glenda Marquez. Todos os direitos reservados." }) }) })] }));
}
