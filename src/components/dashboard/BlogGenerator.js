import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { Sparkles, Copy, Check, Loader, AlertCircle, Zap, Image as ImageIcon, MessageCircle, Lightbulb } from 'lucide-react';
import { toast } from 'sonner';
export function BlogGenerator() {
    const [theme, setTheme] = useState('');
    const [phone, setPhone] = useState('');
    const [category, setCategory] = useState('');
    const [summary, setSummary] = useState('');
    const [loading, setLoading] = useState(false);
    const [generatedHtml, setGeneratedHtml] = useState('');
    const [copied, setCopied] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const validateForm = () => {
        if (!theme.trim()) {
            toast.error('Preencha o tema do artigo');
            return false;
        }
        if (!phone.trim()) {
            toast.error('Preencha o telefone para contato');
            return false;
        }
        if (!category.trim()) {
            toast.error('Selecione uma categoria');
            return false;
        }
        if (!summary.trim()) {
            toast.error('Preencha o resumo do artigo');
            return false;
        }
        return true;
    };
    const generatePost = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }
        setLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/generate-blog-post`, {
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
            });
            if (!response.ok) {
                const error = await response.json();
                toast.error(error.error || 'Erro ao gerar post');
                return;
            }
            const result = await response.json();
            setGeneratedHtml(result.html);
            setEditMode(true);
            toast.success('Artigo gerado com sucesso! Agora você pode editar antes de postar.');
        }
        catch (err) {
            console.error('Erro:', err);
            toast.error('Erro ao gerar post');
        }
        finally {
            setLoading(false);
        }
    };
    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedHtml);
        setCopied(true);
        toast.success('Código copiado!');
        setTimeout(() => setCopied(false), 2000);
    };
    return (_jsxs("div", { className: "space-y-8", children: [_jsx("div", { className: "bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8", children: _jsxs("div", { className: "flex items-start gap-4", children: [_jsx("div", { className: "p-3 bg-green-500 rounded-lg flex-shrink-0", children: _jsx(AlertCircle, { className: "w-6 h-6 text-white" }) }), _jsxs("div", { className: "space-y-3 flex-1", children: [_jsx("h3", { className: "text-lg font-bold text-green-900", children: "Como Funciona?" }), _jsx("p", { className: "text-green-800 font-medium mb-3", children: "Preencha apenas 4 informa\u00E7\u00F5es e deixe a IA fazer o resto:" }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [_jsxs("div", { className: "flex gap-3", children: [_jsx(Zap, { className: "w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-green-900 text-sm", children: "Tema do Artigo" }), _jsx("p", { className: "text-sm text-green-700", children: "Qual \u00E9 o assunto principal?" })] })] }), _jsxs("div", { className: "flex gap-3", children: [_jsx(MessageCircle, { className: "w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-green-900 text-sm", children: "Telefone para Contato" }), _jsx("p", { className: "text-sm text-green-700", children: "WhatsApp com link autom\u00E1tico" })] })] }), _jsxs("div", { className: "flex gap-3", children: [_jsx(Sparkles, { className: "w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-green-900 text-sm", children: "Categoria" }), _jsx("p", { className: "text-sm text-green-700", children: "Selecione entre as op\u00E7\u00F5es" })] })] }), _jsxs("div", { className: "flex gap-3", children: [_jsx(ImageIcon, { className: "w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-green-900 text-sm", children: "Resumo" }), _jsx("p", { className: "text-sm text-green-700", children: "Breve descri\u00E7\u00E3o do conte\u00FAdo" })] })] })] }), _jsxs("div", { className: "mt-4 pt-4 border-t border-green-200 space-y-2", children: [_jsx("p", { className: "text-sm text-green-800 font-medium", children: "A IA gerar\u00E1 automaticamente:" }), _jsxs("ul", { className: "text-sm text-green-700 space-y-1", children: [_jsx("li", { children: "\u2713 Conte\u00FAdo completo e otimizado para SEO" }), _jsx("li", { children: "\u2713 3 imagens relacionadas ao tema" }), _jsx("li", { children: "\u2713 Bot\u00E3o com chamada para WhatsApp integrada" }), _jsx("li", { children: "\u2713 Tudo pronto para editar e publicar" })] })] })] })] }) }), _jsxs("div", { className: "bg-white rounded-2xl border border-gray-200 p-8", children: [_jsxs("div", { className: "flex items-center gap-3 mb-6", children: [_jsx("div", { className: "p-3 bg-gradient-to-br from-rose-500 to-pink-500 rounded-lg", children: _jsx(Sparkles, { className: "w-6 h-6 text-white" }) }), _jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900", children: "Gerador de Posts com IA" }), _jsx("p", { className: "text-sm text-gray-600", children: "Crie artigos otimizados para SEO automaticamente" })] })] }), _jsxs("form", { onSubmit: generatePost, className: "space-y-6", children: [_jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "\uD83D\uDCDD Tema do Artigo *" }), _jsx("input", { type: "text", value: theme, onChange: (e) => setTheme(e.target.value), placeholder: "Ex: Como lidar com ansiedade no trabalho", className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all", disabled: loading }), _jsx("p", { className: "text-xs text-gray-500", children: "Descreva com clareza o tema principal do seu artigo" })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "\u2728 Categoria *" }), _jsxs("select", { value: category, onChange: (e) => setCategory(e.target.value), className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all", disabled: loading, children: [_jsx("option", { value: "", children: "Selecione uma categoria..." }), _jsx("option", { value: "ansiedade", children: "Ansiedade e P\u00E2nico" }), _jsx("option", { value: "depressao", children: "Depress\u00E3o" }), _jsx("option", { value: "relacionamentos", children: "Relacionamentos" }), _jsx("option", { value: "autoestima", children: "Autoestima e Confian\u00E7a" }), _jsx("option", { value: "estresse", children: "Estresse e Burnout" }), _jsx("option", { value: "luto", children: "Luto e Perda" }), _jsx("option", { value: "trauma", children: "Trauma" }), _jsx("option", { value: "saude-mental", children: "Sa\u00FAde Mental" })] }), _jsx("p", { className: "text-xs text-gray-500", children: "Escolha a categoria mais relevante para seu artigo" })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "\uD83D\uDCC4 Resumo do Artigo *" }), _jsx("textarea", { value: summary, onChange: (e) => setSummary(e.target.value), placeholder: "Ex: Um guia pr\u00E1tico sobre t\u00E9cnicas de respira\u00E7\u00E3o e mindfulness para controlar a ansiedade no ambiente corporativo...", className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all resize-none min-h-24", disabled: loading }), _jsx("p", { className: "text-xs text-gray-500", children: "Resuma em 2-3 frases o que o artigo abordar\u00E1" })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "\uD83D\uDCAC Telefone WhatsApp para Contato *" }), _jsx("input", { type: "tel", value: phone, onChange: (e) => setPhone(e.target.value), placeholder: "Ex: 5511999999999", className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all", disabled: loading }), _jsx("p", { className: "text-xs text-gray-500", children: "Formato: 55 (c\u00F3digo pa\u00EDs) + DDD + n\u00FAmero. O link ser\u00E1 adicionado automaticamente" })] }), _jsx("button", { type: "submit", disabled: loading, className: "w-full px-6 py-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2 disabled:opacity-50", children: loading ? (_jsxs(_Fragment, { children: [_jsx(Loader, { className: "w-5 h-5 animate-spin" }), "Gerando artigo..."] })) : (_jsxs(_Fragment, { children: [_jsx(Sparkles, { className: "w-5 h-5" }), "Gerar Artigo"] })) })] })] }), generatedHtml && (_jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "bg-white rounded-2xl border border-gray-200 p-8", children: [_jsx("h3", { className: "text-lg font-bold text-gray-900 mb-4", children: "Pr\u00E9-visualiza\u00E7\u00E3o" }), _jsx("div", { className: "border border-gray-200 rounded-xl p-6 overflow-auto max-h-96 bg-gray-50", children: _jsx("div", { dangerouslySetInnerHTML: { __html: generatedHtml } }) })] }), _jsxs("div", { className: "flex gap-3", children: [_jsx("button", { onClick: copyToClipboard, className: "flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all", children: copied ? (_jsxs(_Fragment, { children: [_jsx(Check, { className: "w-5 h-5" }), "Copiado!"] })) : (_jsxs(_Fragment, { children: [_jsx(Copy, { className: "w-5 h-5" }), "Copiar C\u00F3digo HTML"] })) }), _jsx("button", { onClick: () => {
                                    setGeneratedHtml('');
                                    setTheme('');
                                    setPhone('');
                                }, className: "flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:border-gray-400 hover:bg-gray-50 font-semibold transition-all", children: "Gerar Novo" })] }), _jsxs("div", { className: "bg-blue-50 border border-blue-200 p-4 rounded-xl flex gap-3", children: [_jsx(Lightbulb, { className: "w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" }), _jsx("p", { className: "text-sm text-blue-800", children: "O c\u00F3digo HTML foi gerado com otimiza\u00E7\u00F5es de SEO, 3 imagens relacionadas ao tema e bot\u00F5es para contato via WhatsApp." })] })] }))] }));
}
