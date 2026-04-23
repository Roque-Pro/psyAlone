import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Navbar } from '@/components';
import { Heart, CheckCircle } from 'lucide-react';
import { db } from '@/lib/db';
import { useAuth } from '@/lib/AuthContext';
import { toast } from 'sonner';
import { generateAcolhimento } from '@/lib/gemini';
export function AvaliacaoPage() {
    const { userId, loading: authLoading } = useAuth();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [acolhimento, setAcolhimento] = useState('');
    const [acolhimentoLoading, setAcolhimentoLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        area: '',
        description: '',
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setAcolhimentoLoading(true);
        try {
            // Gera acolhimento com IA
            console.log('🤖 Gerando acolhimento com IA...');
            const acolhimentoGerado = await generateAcolhimento({
                name: formData.name,
                area: formData.area,
                description: formData.description,
            });
            setAcolhimento(acolhimentoGerado);
            console.log('✅ Acolhimento gerado:', acolhimentoGerado);
            const diagnosticData = {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                area: formData.area,
                description: formData.description,
                status: 'new',
                assigned_to: userId,
                acolhimento: acolhimentoGerado,
            };
            console.log('📝 Salvando avaliação com assigned_to:', userId, diagnosticData);
            const result = await db.diagnostics.insert([diagnosticData]);
            console.log('✅ Resultado:', result);
            toast.success('Avaliação enviada com sucesso!');
            setSubmitted(true);
            // Não reseta, deixa a mensagem disponível
        }
        catch (err) {
            console.error('❌ Erro ao enviar:', err);
            toast.error(`Erro ao enviar avaliação: ${err?.message || 'Erro desconhecido'}`);
        }
        finally {
            setLoading(false);
            setAcolhimentoLoading(false);
        }
    };
    if (authLoading) {
        return (_jsxs("div", { className: "min-h-screen bg-gradient-subtle", children: [_jsx(Navbar, {}), _jsx("div", { className: "flex items-center justify-center min-h-[calc(100vh-80px)]", children: _jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500" }) })] }));
    }
    if (submitted) {
        return (_jsxs("div", { className: "min-h-screen bg-gradient-subtle", children: [_jsx(Navbar, {}), _jsxs("div", { className: "max-w-3xl mx-auto px-4 py-12", children: [_jsxs("div", { className: "card-solid p-12 mb-8", children: [_jsx("div", { className: "w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-gradient-brand rounded-2xl", children: _jsx(CheckCircle, { className: "w-12 h-12 text-white" }) }), _jsxs("h2", { className: "text-3xl font-display font-bold text-gray-900 mb-4 text-center", children: ["Obrigado, ", formData.name, "!"] }), _jsx("p", { className: "text-gray-600 mb-8 text-center text-lg", children: "Seu formul\u00E1rio foi recebido com sucesso." })] }), acolhimentoLoading ? (_jsx("div", { className: "card-solid p-8 mb-8", children: _jsxs("div", { className: "flex items-center justify-center gap-3 mb-4", children: [_jsx("div", { className: "animate-spin rounded-full h-5 w-5 border-b-2 border-brand-500" }), _jsx("p", { className: "text-gray-600", children: "Gerando acolhimento personalizado..." })] }) })) : acolhimento && (_jsxs("div", { className: "card-solid p-8 mb-8 bg-gradient-to-br from-brand-50 to-accent-50 border-l-4 border-brand-500", children: [_jsxs("div", { className: "flex items-start gap-3 mb-4", children: [_jsx(Heart, { className: "w-6 h-6 text-brand-500 flex-shrink-0 mt-1" }), _jsx("h3", { className: "text-xl font-display font-bold text-brand-900", children: "Mensagem da Dra. Glenda" })] }), _jsx("div", { className: "text-gray-700 leading-relaxed whitespace-pre-wrap font-light", children: acolhimento })] })), _jsxs("div", { className: "card-solid p-6 bg-gradient-to-br from-brand-50 to-brand-100/50 border-l-4 border-brand-500 mb-8", children: [_jsx("h3", { className: "font-semibold text-gray-900 mb-3", children: "Pr\u00F3ximos Passos" }), _jsxs("ul", { className: "space-y-2 text-gray-700 text-sm", children: [_jsx("li", { children: "\u2713 Entraremos em contato em breve para agendar sua avalia\u00E7\u00E3o inicial" }), _jsxs("li", { children: ["\u2713 Voc\u00EA receber\u00E1 mensagem em ", _jsx("strong", { children: formData.phone }), " ou ", _jsx("strong", { children: formData.email })] }), _jsx("li", { children: "\u2713 Nossa equipe est\u00E1 pronta para acolh\u00EA-lo(a)" })] })] }), _jsx("div", { className: "text-center", children: _jsx("button", { onClick: () => {
                                    setSubmitted(false);
                                    setFormData({ name: '', email: '', phone: '', area: '', description: '' });
                                    setStep(1);
                                    setAcolhimento('');
                                }, className: "btn-primary", children: "Voltar ao In\u00EDcio" }) })] })] }));
    }
    return (_jsxs("div", { className: "min-h-screen bg-gradient-subtle flex flex-col", children: [_jsx(Navbar, {}), _jsxs("div", { className: "flex-1 max-w-4xl mx-auto px-4 py-3 w-full", children: [_jsxs("div", { className: "text-center mb-4", children: [_jsxs("div", { className: "badge mb-1 inline-flex text-xs", children: [_jsx(Heart, { className: "w-3 h-3" }), _jsx("span", { children: "Primeiros Passos" })] }), _jsx("h1", { className: "text-2xl font-display font-bold text-gray-900 mb-1", children: "Avalia\u00E7\u00E3o Inicial Gratuita" }), _jsx("p", { className: "text-xs text-gray-600 max-w-2xl mx-auto", children: "Preencha o formul\u00E1rio para iniciar seu processo." })] }), _jsx("div", { className: "mb-4", children: _jsxs("div", { className: "flex justify-between items-center relative", children: [_jsx("div", { className: "absolute top-6 left-0 right-0 h-1 bg-brand-100" }), _jsx("div", { className: `absolute top-6 left-0 h-1 bg-gradient-brand transition-all duration-500`, style: { width: `${((step - 1) / 2) * 100}%` } }), [1, 2, 3].map((s) => (_jsxs("div", { className: "flex flex-col items-center flex-1 relative z-10", children: [_jsx("div", { className: `w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${step >= s
                                                ? 'bg-gradient-brand text-white shadow-glow'
                                                : 'bg-brand-100 text-brand-600'}`, children: s }), _jsx("p", { className: "text-xs mt-1 text-gray-600 text-center font-medium", children: s === 1 ? 'Dados' : s === 2 ? 'Desafios' : 'Confirmar' })] }, s)))] }) }), _jsxs("form", { onSubmit: handleSubmit, className: "card-solid p-4 space-y-4", children: [step === 1 && (_jsxs("div", { className: "space-y-4 animate-fade-in", children: [_jsx("h2", { className: "font-display text-lg font-bold text-gray-900", children: "Dados Pessoais" }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-700 mb-1", children: "Nome Completo *" }), _jsx("input", { type: "text", name: "name", value: formData.name, onChange: handleChange, className: "input-field py-2", placeholder: "Nome", required: true })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-700 mb-1", children: "Email" }), _jsx("input", { type: "email", name: "email", value: formData.email, onChange: handleChange, className: "input-field py-2", placeholder: "email@email.com" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-700 mb-1", children: "Telefone / WhatsApp *" }), _jsx("input", { type: "tel", name: "phone", value: formData.phone, onChange: handleChange, className: "input-field py-2", placeholder: "(11) 99999-9999", required: true })] }), _jsx("button", { type: "button", onClick: () => setStep(2), className: "btn-primary w-full mt-3 py-2 text-sm", children: "Pr\u00F3ximo" })] })), step === 2 && (_jsxs("div", { className: "space-y-4 animate-fade-in", children: [_jsx("h2", { className: "font-display text-lg font-bold text-gray-900", children: "Desafios" }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-700 mb-1", children: "Principal \u00C1rea de Interesse *" }), _jsxs("select", { name: "area", value: formData.area, onChange: handleChange, className: "input-field py-2 text-sm", required: true, children: [_jsx("option", { value: "", children: "Selecione..." }), _jsx("option", { value: "ansiedade", children: "Ansiedade" }), _jsx("option", { value: "depressao", children: "Depress\u00E3o" }), _jsx("option", { value: "relacionamentos", children: "Relacionamentos" }), _jsx("option", { value: "autoestima", children: "Autoestima" }), _jsx("option", { value: "estresse", children: "Estresse" }), _jsx("option", { value: "luto", children: "Luto" }), _jsx("option", { value: "trauma", children: "Trauma" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-semibold text-gray-700 mb-1", children: "Seus Desafios *" }), _jsx("textarea", { name: "description", value: formData.description, onChange: handleChange, className: "input-field min-h-24 resize-none text-sm", placeholder: "Como se sente? H\u00E1 quanto tempo?", required: true })] }), _jsxs("div", { className: "flex gap-3 mt-3", children: [_jsx("button", { type: "button", onClick: () => setStep(1), className: "btn-secondary flex-1 py-2 text-sm", children: "Voltar" }), _jsx("button", { type: "button", onClick: () => setStep(3), className: "btn-primary flex-1 py-2 text-sm", children: "Pr\u00F3ximo" })] })] })), step === 3 && (_jsxs("div", { className: "space-y-4 animate-fade-in", children: [_jsx("h2", { className: "font-display text-lg font-bold text-gray-900", children: "Confirma\u00E7\u00E3o" }), _jsxs("div", { className: "bg-gradient-to-br from-brand-50 to-accent-50 p-3 rounded-lg border border-brand-200 space-y-2 text-sm", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs font-semibold text-gray-600", children: "Nome" }), _jsx("p", { className: "font-semibold text-gray-900", children: formData.name })] }), _jsxs("div", { className: "border-t border-brand-100 pt-2", children: [_jsx("p", { className: "text-xs font-semibold text-gray-600", children: "Contato" }), _jsx("p", { className: "font-semibold text-gray-900", children: formData.phone })] }), _jsxs("div", { className: "border-t border-brand-100 pt-2", children: [_jsx("p", { className: "text-xs font-semibold text-gray-600", children: "\u00C1rea" }), _jsx("p", { className: "font-semibold text-gray-900 capitalize", children: formData.area })] })] }), _jsxs("label", { className: "flex items-start gap-2 cursor-pointer group", children: [_jsx("input", { type: "checkbox", required: true, className: "mt-0.5 w-4 h-4 rounded border border-brand-200 cursor-pointer" }), _jsx("span", { className: "text-xs text-gray-700", children: "Confirmo os dados e autorizo contato" })] }), _jsxs("div", { className: "flex gap-3 mt-3", children: [_jsx("button", { type: "button", onClick: () => setStep(2), className: "btn-secondary flex-1 py-2 text-sm", children: "Voltar" }), _jsx("button", { type: "submit", disabled: loading, className: "btn-primary flex-1 py-2 text-sm disabled:opacity-50", children: loading ? 'Enviando...' : 'Enviar' })] })] }))] })] })] }));
}
