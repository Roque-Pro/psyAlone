import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '@/lib/db';
import { toast } from 'sonner';
import { ArrowLeft, Eye, Share2 } from 'lucide-react';
export function BlogReadPage() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        loadPost();
    }, [slug]);
    const loadPost = async () => {
        try {
            setLoading(true);
            const { data } = await db.blog_posts.select();
            const posts = (data || []);
            const foundPost = posts.find(p => p.slug === slug);
            if (foundPost) {
                setPost(foundPost);
                // Increment views
                await db.blog_posts.update(foundPost.id, {
                    views_count: (foundPost.views_count || 0) + 1
                });
            }
            else {
                toast.error('Post não encontrado');
                navigate('/blog');
            }
        }
        catch (err) {
            console.error('Erro ao carregar post:', err);
            toast.error('Erro ao carregar post');
            navigate('/blog');
        }
        finally {
            setLoading(false);
        }
    };
    if (loading) {
        return (_jsx("div", { className: "flex justify-center items-center min-h-screen", children: _jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500" }) }));
    }
    if (!post) {
        return (_jsx("div", { className: "flex justify-center items-center min-h-screen", children: _jsx("p", { className: "text-gray-500", children: "Post n\u00E3o encontrado" }) }));
    }
    return (_jsxs("div", { className: "min-h-screen bg-gray-50", children: [_jsx("div", { className: "bg-white border-b border-gray-200", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 py-6 flex items-center justify-between", children: [_jsxs("button", { onClick: () => navigate('/blog'), className: "flex items-center gap-2 text-rose-600 hover:text-rose-700 font-medium transition-colors", children: [_jsx(ArrowLeft, { className: "w-5 h-5" }), "Voltar"] }), _jsxs("div", { className: "flex items-center gap-4 text-sm text-gray-600", children: [_jsxs("span", { className: "flex items-center gap-1", children: [_jsx(Eye, { className: "w-4 h-4" }), post.views_count, " visualiza\u00E7\u00F5es"] }), _jsx("span", { children: new Date(post.created_at).toLocaleDateString('pt-BR') })] })] }) }), _jsxs("div", { className: "max-w-4xl mx-auto px-4 py-12", children: [_jsx("h1", { className: "text-5xl font-bold text-gray-900 mb-6 leading-tight", children: post.title }), _jsxs("div", { className: "flex items-center gap-4 mb-8 pb-8 border-b border-gray-200", children: [post.category && (_jsx("span", { className: "px-4 py-2 bg-rose-100 text-rose-700 rounded-full text-sm font-semibold", children: post.category })), post.tags && post.tags.length > 0 && (_jsx("div", { className: "flex flex-wrap gap-2", children: post.tags.slice(0, 3).map((tag, idx) => (_jsxs("span", { className: "px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs", children: ["#", tag] }, idx))) }))] }), post.featured_image && (_jsx("div", { className: "mb-12 rounded-2xl overflow-hidden shadow-lg", children: _jsx("img", { src: post.featured_image, alt: post.title, className: "w-full h-96 object-cover" }) })), post.excerpt && (_jsx("p", { className: "text-xl text-gray-600 mb-8 leading-relaxed italic", children: post.excerpt })), _jsx("div", { className: "prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-rose-600 prose-a:hover:text-rose-700 prose-strong:text-gray-900", children: _jsx("div", { dangerouslySetInnerHTML: { __html: post.html_content }, className: "text-gray-700 leading-relaxed" }) }), _jsx("div", { className: "mt-12 pt-8 border-t border-gray-200", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("div", { children: _jsxs("p", { className: "text-sm text-gray-600", children: ["Publicado em ", new Date(post.created_at).toLocaleDateString('pt-BR', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })] }) }), _jsxs("button", { onClick: () => {
                                        navigator.share({
                                            title: post.title,
                                            text: post.excerpt || post.title,
                                            url: window.location.href,
                                        }).catch(() => {
                                            navigator.clipboard.writeText(window.location.href);
                                            toast.success('Link copiado!');
                                        });
                                    }, className: "flex items-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors", children: [_jsx(Share2, { className: "w-4 h-4" }), "Compartilhar"] })] }) })] })] }));
}
