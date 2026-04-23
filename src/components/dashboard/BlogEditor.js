import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '@/lib/db';
import { toast } from 'sonner';
import { Eye, Save, Trash2, Edit2, Sparkles, Loader, Check, ExternalLink, FileText, Lightbulb, AlertCircle, Zap, Image as ImageIcon, MessageCircle } from 'lucide-react';
export function BlogEditor() {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [excerpt, setExcerpt] = useState('');
    const [category, setCategory] = useState('');
    const [htmlContent, setHtmlContent] = useState('');
    const [featuredImage, setFeaturedImage] = useState('');
    const [tags, setTags] = useState('');
    const [published, setPublished] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [posts, setPosts] = useState([]);
    const [postsLoading, setPostsLoading] = useState(true);
    const [tab, setTab] = useState('editor');
    // AI Generator fields
    const [theme, setTheme] = useState('');
    const [phone, setPhone] = useState('');
    const [aiCategory, setAiCategory] = useState('');
    const [aiSummary, setAiSummary] = useState('');
    const [aiLoading, setAiLoading] = useState(false);
    const [generatedHtml, setGeneratedHtml] = useState('');
    const [copied, setCopied] = useState(false);
    useEffect(() => {
        loadPosts();
    }, []);
    const loadPosts = async () => {
        try {
            setPostsLoading(true);
            const { data } = await db.blog_posts.select();
            setPosts((data || []));
        }
        catch (err) {
            console.error('Erro ao carregar posts:', err);
            toast.error('Erro ao carregar posts');
        }
        finally {
            setPostsLoading(false);
        }
    };
    const generateSlug = (text) => {
        return text
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .trim();
    };
    const fixImageUrl = (url) => {
        // Se for URL dinâmica do Unsplash (source.unsplash.com), converter para URL estática funcional
        if (url.includes('source.unsplash.com')) {
            return 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0';
        }
        return url;
    };
    const getThemeBasedImages = (themeText) => {
        const themeLower = themeText.toLowerCase();
        // Mapa ROBUSTO de palavras-chave para 3 imagens REAIS e diferentes relacionadas ao tema
        const imageMap = {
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
        };
        // Procurar por palavras-chave no tema
        for (const [keywords, images] of Object.entries(imageMap)) {
            const keywordsList = keywords.split('|');
            if (keywordsList.some(keyword => themeLower.includes(keyword))) {
                return images;
            }
        }
        // Imagens padrão DIVERSAS se nenhuma categoria encaixar
        return [
            'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0',
            'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0',
            'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.1.0',
        ];
    };
    const fixAllImagesInHtml = (html) => {
        // Obter imagens relevantes baseado no tema
        const themeBasedImages = getThemeBasedImages(theme);
        let imageIndex = 0;
        // Substituir todas as URLs inválidas de imagem
        return html.replace(/<img([^>]+)src=["']([^"']+)["']([^>]*)>/gi, (match, before, src, after) => {
            // Se for URL dinâmica do Unsplash ou vazia, usar uma imagem temática
            if (src.includes('source.unsplash.com') || !src.trim()) {
                const validUrl = themeBasedImages[imageIndex % themeBasedImages.length];
                imageIndex++;
                return `<img${before}src="${validUrl}"${after}>`;
            }
            return match;
        });
    };
    const extractFirstImage = (html) => {
        const imgMatch = html.match(/<img[^>]+src=["']([^"']+)["']/i);
        let url = imgMatch ? imgMatch[1] : '';
        // Corrigir URLs inválidas
        url = fixImageUrl(url);
        console.log('🖼️ Primeira imagem extraída:', url);
        console.log('📄 HTML recebido tem', html.length, 'caracteres');
        return url;
    };
    const extractSummary = (html) => {
        // Remove all HTML tags
        const textContent = html.replace(/<[^>]*>/g, '');
        // Get first 160 characters (typical excerpt length)
        const summary = textContent.trim().substring(0, 160);
        // Add ellipsis if there's more text
        return summary.length < textContent.length ? summary + '...' : summary;
    };
    const generateSmartTags = (theme) => {
        // Psychology-related tags based on theme
        const commonTags = ['psicologia', 'saúde mental', 'bem-estar', 'desenvolvimento pessoal'];
        // Extract key words from theme
        const themeWords = theme.toLowerCase()
            .split(/\s+/)
            .filter(word => word.length > 3)
            .slice(0, 3);
        // Combine theme words with common psychology tags
        const allTags = [...themeWords, ...commonTags.slice(0, 2)];
        // Remove duplicates and return
        return [...new Set(allTags)].slice(0, 5).join(', ');
    };
    const generatePost = async (e) => {
        e.preventDefault();
        if (!theme.trim()) {
            toast.error('Preencha o tema do artigo');
            return;
        }
        if (!aiCategory.trim()) {
            toast.error('Selecione uma categoria');
            return;
        }
        if (!aiSummary.trim()) {
            toast.error('Preencha o resumo do artigo');
            return;
        }
        if (!phone.trim()) {
            toast.error('Preencha o telefone para contato');
            return;
        }
        setAiLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/generate-blog-post`, {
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
            });
            if (!response.ok) {
                const error = await response.json();
                toast.error(error.error || 'Erro ao gerar post');
                return;
            }
            const result = await response.json();
            // Corrigir todas as imagens no HTML antes de usar
            const fixedHtml = fixAllImagesInHtml(result.html);
            setGeneratedHtml(fixedHtml);
            console.log('✅ HTML Completo recebido:', fixedHtml.substring(0, 500));
            // Extract first image from HTML
            const firstImage = extractFirstImage(fixedHtml);
            // Generate smart tags
            const smartTags = generateSmartTags(theme);
            // Extract summary from HTML
            const summary = extractSummary(fixedHtml);
            console.log('📸 Imagem extraída:', firstImage);
            console.log('🏷️ Tags geradas:', smartTags);
            console.log('📝 Resumo:', summary);
            // Auto-fill fields from the theme
            setTitle(theme);
            setExcerpt(''); // Deixar vazio para usuário preencher
            setCategory('');
            setHtmlContent(fixedHtml);
            setFeaturedImage(firstImage);
            setTags(smartTags);
            console.log('✨ Tudo preenchido. Featured image agora é:', firstImage);
            toast.success('Post gerado com sucesso! Agora preencha o resumo e revise os dados.');
        }
        catch (err) {
            console.error('Erro:', err);
            toast.error('Erro ao gerar post');
        }
        finally {
            setAiLoading(false);
        }
    };
    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedHtml);
        setCopied(true);
        toast.success('Código copiado!');
        setTimeout(() => setCopied(false), 2000);
    };
    const handleDeletePost = async (postId) => {
        if (!confirm('Tem certeza que deseja deletar este post? Esta ação não pode ser desfeita.')) {
            return;
        }
        try {
            setLoading(true);
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/blog_posts/${postId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (!response.ok) {
                toast.error('Erro ao deletar post');
                return;
            }
            toast.success('Post deletado com sucesso');
            loadPosts();
        }
        catch (err) {
            console.error('Erro ao deletar:', err);
            toast.error('Erro ao deletar post');
        }
        finally {
            setLoading(false);
        }
    };
    const handlePublish = async () => {
        if (!title.trim()) {
            toast.error('Título é obrigatório');
            return;
        }
        if (!excerpt.trim()) {
            toast.error('Resumo é obrigatório - escreva uma descrição atrativa para o post');
            return;
        }
        if (excerpt.length < 20) {
            toast.error('Resumo deve ter pelo menos 20 caracteres');
            return;
        }
        if (!category.trim()) {
            toast.error('Categoria é obrigatória - selecione uma categoria para o post');
            return;
        }
        if (!htmlContent.trim()) {
            toast.error('Conteúdo é obrigatório');
            return;
        }
        setLoading(true);
        try {
            const slug = generateSlug(title);
            const tagArray = tags
                .split(',')
                .map((t) => t.trim())
                .filter((t) => t.length > 0);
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
            ]);
            toast.success(published
                ? '✨ Post publicado! Já está no seu blog!'
                : '✓ Post salvo como rascunho');
            setTitle('');
            setExcerpt('');
            setCategory('');
            setHtmlContent('');
            setFeaturedImage('');
            setTags('');
            setPublished(false);
            loadPosts();
        }
        catch (err) {
            toast.error('Erro ao publicar');
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex gap-2 border-b border-gray-200", children: [_jsxs("button", { onClick: () => setTab('editor'), className: `px-6 py-3 font-semibold transition-all border-b-2 flex items-center gap-2 ${tab === 'editor'
                            ? 'border-rose-600 text-rose-600'
                            : 'border-transparent text-gray-600 hover:text-gray-900'}`, children: [_jsx(Sparkles, { className: "w-4 h-4" }), "Post IA"] }), _jsxs("button", { onClick: () => setTab('list'), className: `px-6 py-3 font-semibold transition-all border-b-2 ${tab === 'list'
                            ? 'border-rose-600 text-rose-600'
                            : 'border-transparent text-gray-600 hover:text-gray-900'}`, children: [_jsx(FileText, { className: "w-4 h-4" }), "Meus Posts (", posts.length, ")"] })] }), tab === 'editor' && (_jsxs("div", { className: "space-y-6", children: [_jsx("div", { className: "bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8", children: _jsxs("div", { className: "flex items-start gap-4", children: [_jsx("div", { className: "p-3 bg-green-500 rounded-lg flex-shrink-0", children: _jsx(AlertCircle, { className: "w-6 h-6 text-white" }) }), _jsxs("div", { className: "space-y-3 flex-1", children: [_jsx("h3", { className: "text-lg font-bold text-green-900", children: "Como Funciona?" }), _jsx("p", { className: "text-green-800 font-medium mb-3", children: "Preencha apenas 4 informa\u00E7\u00F5es e deixe a IA fazer o resto:" }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [_jsxs("div", { className: "flex gap-3", children: [_jsx(Zap, { className: "w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-green-900 text-sm", children: "Tema do Artigo" }), _jsx("p", { className: "text-sm text-green-700", children: "Qual \u00E9 o assunto principal?" })] })] }), _jsxs("div", { className: "flex gap-3", children: [_jsx(MessageCircle, { className: "w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-green-900 text-sm", children: "Telefone para Contato" }), _jsx("p", { className: "text-sm text-green-700", children: "WhatsApp com link autom\u00E1tico" })] })] }), _jsxs("div", { className: "flex gap-3", children: [_jsx(Sparkles, { className: "w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-green-900 text-sm", children: "Categoria" }), _jsx("p", { className: "text-sm text-green-700", children: "Selecione entre as op\u00E7\u00F5es" })] })] }), _jsxs("div", { className: "flex gap-3", children: [_jsx(ImageIcon, { className: "w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-green-900 text-sm", children: "Resumo" }), _jsx("p", { className: "text-sm text-green-700", children: "Breve descri\u00E7\u00E3o do conte\u00FAdo" })] })] })] }), _jsxs("div", { className: "mt-4 pt-4 border-t border-green-200 space-y-2", children: [_jsx("p", { className: "text-sm text-green-800 font-medium", children: "A IA gerar\u00E1 automaticamente:" }), _jsxs("ul", { className: "text-sm text-green-700 space-y-1", children: [_jsx("li", { children: "\u2713 Conte\u00FAdo completo e otimizado para SEO" }), _jsx("li", { children: "\u2713 3 imagens relacionadas ao tema" }), _jsx("li", { children: "\u2713 Bot\u00E3o com chamada para WhatsApp integrada" }), _jsx("li", { children: "\u2713 Tudo pronto para editar e publicar" })] })] })] })] }) }), _jsxs("div", { className: "bg-white rounded-2xl border border-gray-200 p-8", children: [_jsxs("div", { className: "flex items-center gap-3 mb-6", children: [_jsx("div", { className: "p-3 bg-gradient-to-br from-rose-500 to-pink-500 rounded-lg", children: _jsx(Sparkles, { className: "w-6 h-6 text-white" }) }), _jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900", children: "Gerador de Posts com IA" }), _jsx("p", { className: "text-sm text-gray-600", children: "Crie artigos otimizados para SEO automaticamente" })] })] }), _jsxs("form", { onSubmit: generatePost, className: "space-y-6", children: [_jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs("div", { className: "space-y-2", children: [_jsxs("label", { className: "block text-sm font-semibold text-gray-700", children: ["Tema do Artigo ", _jsx("span", { className: "text-red-500", children: "*" })] }), _jsx("input", { type: "text", value: theme, onChange: (e) => setTheme(e.target.value), placeholder: "Ex: Como lidar com ansiedade no trabalho", className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all", disabled: aiLoading }), _jsx("p", { className: "text-xs text-gray-500", children: "Descreva o tema que deseja para o artigo" })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Telefone para Contato (WhatsApp) *" }), _jsx("input", { type: "tel", value: phone, onChange: (e) => setPhone(e.target.value), placeholder: "Ex: 11999999999", className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all", disabled: aiLoading }), _jsx("p", { className: "text-xs text-gray-500", children: "Apenas n\u00FAmeros. Ex: 55 + DDD + n\u00FAmero" })] })] }), _jsx("button", { type: "submit", disabled: aiLoading, className: "w-full px-6 py-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2 disabled:opacity-50", children: aiLoading ? (_jsxs(_Fragment, { children: [_jsx(Loader, { className: "w-5 h-5 animate-spin" }), "Gerando artigo..."] })) : (_jsxs(_Fragment, { children: [_jsx(Sparkles, { className: "w-5 h-5" }), "Gerar Artigo"] })) })] })] }), generatedHtml && (_jsx("div", { className: "bg-blue-50 border border-blue-200 p-4 rounded-xl", children: _jsx("p", { className: "text-sm text-blue-800", children: "\uD83D\uDCA1 O c\u00F3digo HTML foi gerado com otimiza\u00E7\u00F5es de SEO, 3 imagens relacionadas ao tema e bot\u00F5es para contato via WhatsApp." }) })), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [_jsxs("div", { className: "lg:col-span-2 space-y-6", children: [_jsxs("div", { className: "bg-white p-6 rounded-lg border border-gray-200", children: [_jsxs("label", { className: "block text-sm font-semibold text-gray-700 mb-3", children: ["T\u00EDtulo do Post ", _jsx("span", { className: "text-red-500", children: "*" })] }), _jsx("input", { type: "text", value: title, onChange: (e) => setTitle(e.target.value), placeholder: "Ex: Como lidar com ansiedade", className: "w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 text-lg" }), _jsxs("p", { className: "text-xs text-gray-500 mt-2", children: ["Slug: ", _jsx("code", { className: "bg-gray-100 px-2 py-1 rounded text-gray-700", children: generateSlug(title) || 'seu-titulo' })] })] }), _jsxs("div", { className: "bg-white p-6 rounded-lg border border-gray-200", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-3", children: "Imagem de Destaque" }), _jsx("input", { type: "url", value: featuredImage, onChange: (e) => setFeaturedImage(e.target.value), placeholder: "https://exemplo.com/imagem.jpg", className: "w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 mb-4" }), featuredImage && (_jsx("div", { className: "relative rounded-lg overflow-hidden h-48 bg-gray-100 border border-gray-200", children: _jsx("img", { src: featuredImage, alt: "Preview", className: "w-full h-full object-cover", onError: () => toast.error('Erro ao carregar imagem') }) }))] }), _jsxs("div", { className: "bg-white p-6 rounded-lg border border-gray-200 space-y-4", children: [_jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsxs("label", { className: "block text-sm font-semibold text-gray-700 mb-2", children: ["Categoria ", _jsx("span", { className: "text-red-500", children: "*" })] }), _jsxs("select", { value: category, onChange: (e) => setCategory(e.target.value), className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500", children: [_jsx("option", { value: "", children: "Selecione uma categoria" }), _jsx("option", { value: "Ansiedade", children: "Ansiedade" }), _jsx("option", { value: "Depress\u00E3o", children: "Depress\u00E3o" }), _jsx("option", { value: "Relacionamentos", children: "Relacionamentos" }), _jsx("option", { value: "Autoestima", children: "Autoestima" }), _jsx("option", { value: "Estresse", children: "Estresse" }), _jsx("option", { value: "Dicas", children: "Dicas" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-2", children: "Tags" }), _jsx("input", { type: "text", value: tags, onChange: (e) => setTags(e.target.value), placeholder: "sa\u00FAde, bem-estar, psicologia", className: "w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500" })] })] }), _jsxs("div", { children: [_jsxs("label", { className: "block text-sm font-semibold text-gray-700 mb-2", children: ["Resumo ", _jsx("span", { className: "text-red-500", children: "*" })] }), _jsx("textarea", { value: excerpt, onChange: (e) => setExcerpt(e.target.value), placeholder: "Escreva um resumo atrativo do post (m\u00EDnimo 20 caracteres)", className: "w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 resize-none", rows: 3, maxLength: 200 }), _jsxs("p", { className: "text-xs text-gray-500 mt-1", children: [excerpt.length, "/200 caracteres ", excerpt.length < 20 ? _jsx("span", { className: "text-red-500 ml-2", children: "(m\u00EDnimo 20)" }) : ''] })] })] }), _jsxs("div", { className: "bg-white p-6 rounded-lg border border-gray-200", children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Conte\u00FAdo HTML *" }), _jsxs("button", { type: "button", onClick: () => setShowPreview(!showPreview), className: "flex items-center gap-2 text-sm text-rose-600 hover:text-rose-700 font-medium", children: [_jsx(Eye, { className: "w-4 h-4" }), showPreview ? 'Editar' : 'Pré-visualizar'] })] }), showPreview ? (_jsx("div", { className: "min-h-96 p-6 bg-gray-50 rounded-lg border border-gray-200 prose prose-sm max-w-none text-gray-900", dangerouslySetInnerHTML: { __html: htmlContent } })) : (_jsx("textarea", { value: htmlContent, onChange: (e) => setHtmlContent(e.target.value), placeholder: `<h2>Título da Seção</h2>
<p>Seu conteúdo aqui...</p>
<p>Use tags HTML simples.</p>`, className: "w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 font-mono text-sm resize-none", style: { minHeight: '400px' } })), _jsx("div", { className: "bg-blue-50 p-3 rounded-lg border border-blue-200 mt-4", children: _jsx("p", { className: "text-xs text-blue-800", children: "\uD83D\uDCA1 Use: <p>, <h2>, <h3>, <strong>, <em>, <ul>, <ol>, <li>" }) })] })] }), _jsxs("div", { className: "lg:col-span-1 space-y-6", children: [_jsxs("div", { className: "bg-white p-6 rounded-lg border border-gray-200 space-y-4", children: [_jsx("h3", { className: "font-semibold text-gray-900", children: "Publica\u00E7\u00E3o" }), _jsxs("label", { className: `flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${!published ? 'border-gray-300 bg-gray-50' : 'border-gray-200'}`, children: [_jsx("input", { type: "radio", checked: !published, onChange: () => setPublished(false), className: "w-4 h-4" }), _jsxs("div", { children: [_jsx("p", { className: "font-medium text-gray-900 text-sm", children: "Rascunho" }), _jsx("p", { className: "text-xs text-gray-600", children: "Salvar sem publicar" })] })] }), _jsxs("label", { className: `flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${published ? 'border-rose-400 bg-rose-50' : 'border-gray-200'}`, children: [_jsx("input", { type: "radio", checked: published, onChange: () => setPublished(true), className: "w-4 h-4" }), _jsxs("div", { children: [_jsx("p", { className: "font-medium text-rose-900 text-sm", children: "Publicar" }), _jsx("p", { className: "text-xs text-rose-700", children: "Aparece no blog agora" })] })] }), _jsxs("button", { onClick: handlePublish, disabled: loading, className: "w-full px-4 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2", children: [_jsx(Save, { className: "w-4 h-4" }), loading ? 'Processando...' : published ? 'Publicar' : 'Salvar'] })] }), _jsxs("div", { className: "bg-white p-6 rounded-lg border border-gray-200 space-y-4", children: [_jsx("h3", { className: "font-semibold text-gray-900 text-sm", children: "Pr\u00E9-visualiza\u00E7\u00E3o" }), featuredImage && (_jsx("div", { className: "rounded-lg overflow-hidden h-32 bg-gray-100 border border-gray-200", children: _jsx("img", { src: featuredImage, alt: "Preview", className: "w-full h-full object-cover" }) })), _jsxs("div", { children: [_jsx("h4", { className: "font-semibold text-gray-900 text-sm line-clamp-2", children: title || 'Título do seu post' }), _jsx("p", { className: "text-xs text-gray-600 mt-2 line-clamp-2", children: excerpt || 'Seu resumo aparecerá aqui...' })] }), category && (_jsx("span", { className: "inline-block px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-medium", children: category }))] }), _jsxs("div", { className: "bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-200 space-y-3", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Lightbulb, { className: "w-4 h-4 text-purple-600" }), _jsx("h3", { className: "font-semibold text-gray-900 text-sm", children: "Dicas" })] }), _jsxs("ul", { className: "text-xs text-gray-700 space-y-2", children: [_jsxs("li", { className: "flex items-start gap-2", children: [_jsx(Check, { className: "w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" }), _jsx("span", { children: "T\u00EDtulo claro e envolvente" })] }), _jsxs("li", { className: "flex items-start gap-2", children: [_jsx(Check, { className: "w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" }), _jsx("span", { children: "Imagem atrativa" })] }), _jsxs("li", { className: "flex items-start gap-2", children: [_jsx(Check, { className: "w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" }), _jsx("span", { children: "Resumo descritivo" })] }), _jsxs("li", { className: "flex items-start gap-2", children: [_jsx(Check, { className: "w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" }), _jsx("span", { children: "Conte\u00FAdo bem estruturado" })] }), _jsxs("li", { className: "flex items-start gap-2", children: [_jsx(Check, { className: "w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" }), _jsx("span", { children: "Tags relevantes" })] })] })] })] })] })] })), tab === 'list' && (_jsx("div", { className: "space-y-4", children: postsLoading ? (_jsx("div", { className: "flex justify-center py-12", children: _jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500" }) })) : posts.length === 0 ? (_jsx("div", { className: "bg-white p-12 rounded-2xl border border-gray-200 text-center", children: _jsx("p", { className: "text-gray-500 font-light", children: "Nenhum post criado ainda" }) })) : (_jsx("div", { className: "space-y-3", children: posts.map((post) => (_jsx("div", { className: "bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-medium transition-all duration-300", children: _jsxs("div", { className: "flex items-start justify-between gap-4", children: [_jsxs("div", { className: "flex-1 min-w-0", children: [_jsxs("div", { className: "flex items-center gap-3 mb-2", children: [_jsx("h3", { className: "text-lg font-semibold text-gray-900 truncate", children: post.title }), _jsx("span", { className: `px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${post.published
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-gray-100 text-gray-700'}`, children: post.published ? '📖 Publicado' : '📝 Rascunho' })] }), post.category && (_jsx("span", { className: "text-xs bg-rose-100 text-rose-700 px-3 py-1 rounded-full inline-block mb-2", children: post.category })), _jsx("p", { className: "text-gray-600 text-sm font-light mb-2", children: post.excerpt }), _jsxs("div", { className: "flex items-center gap-4 text-xs text-gray-500 font-light", children: [_jsxs("span", { children: ["\uD83D\uDC41\uFE0F ", post.views_count, " visualiza\u00E7\u00F5es"] }), _jsx("span", { children: new Date(post.created_at).toLocaleDateString('pt-BR') })] })] }), _jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [_jsx("button", { onClick: () => navigate(`/blog/${post.slug}`), className: "p-2 text-gray-600 hover:bg-green-50 hover:text-green-600 rounded-lg transition-all", title: "Visualizar", children: _jsx(ExternalLink, { className: "w-5 h-5" }) }), _jsx("button", { onClick: () => {
                                                setTitle(post.title);
                                                setExcerpt(post.excerpt || '');
                                                setCategory(post.category || '');
                                                setHtmlContent(post.html_content);
                                                setFeaturedImage(post.featured_image || '');
                                                setTags(post.tags?.join(', ') || '');
                                                setPublished(post.published);
                                                setTab('editor');
                                                toast.info('Post carregado para edição');
                                            }, className: "p-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all", title: "Editar", children: _jsx(Edit2, { className: "w-5 h-5" }) }), _jsx("button", { onClick: () => handleDeletePost(post.id), disabled: loading, className: "p-2 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all disabled:opacity-50", title: "Deletar", children: _jsx(Trash2, { className: "w-5 h-5" }) })] })] }) }, post.id))) })) }))] }));
}
