import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { Eye, EyeOff, X } from 'lucide-react';
import { toast } from 'sonner';
export function ChangePasswordModal({ isOpen, onClose, userId }) {
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.currentPassword) {
            toast.error('Digite sua senha atual');
            return;
        }
        if (!formData.newPassword) {
            toast.error('Digite uma nova senha');
            return;
        }
        if (formData.newPassword.length < 6) {
            toast.error('A nova senha deve ter pelo menos 6 caracteres');
            return;
        }
        if (formData.newPassword !== formData.confirmPassword) {
            toast.error('As senhas não coincidem');
            return;
        }
        setLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/auth/change-password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userId,
                    currentPassword: formData.currentPassword,
                    newPassword: formData.newPassword,
                }),
            });
            if (!response.ok) {
                const error = await response.json();
                toast.error(error.error || 'Erro ao alterar senha');
                return;
            }
            toast.success('Senha alterada com sucesso!');
            setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            onClose();
        }
        catch (err) {
            console.error('Erro:', err);
            toast.error('Erro ao alterar senha');
        }
        finally {
            setLoading(false);
        }
    };
    if (!isOpen)
        return null;
    return (_jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center", children: [_jsx("div", { className: "absolute inset-0 bg-black/50", onClick: onClose }), _jsxs("div", { className: "relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-8", children: [_jsxs("div", { className: "flex items-center justify-between mb-6", children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900", children: "Alterar Senha" }), _jsx("button", { onClick: onClose, className: "p-2 hover:bg-gray-100 rounded-lg transition-colors", children: _jsx(X, { className: "w-5 h-5 text-gray-500" }) })] }), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Senha Atual" }), _jsxs("div", { className: "relative", children: [_jsx("input", { type: showCurrent ? 'text' : 'password', name: "currentPassword", value: formData.currentPassword, onChange: handleInputChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all pr-10", placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", disabled: loading }), _jsx("button", { type: "button", onClick: () => setShowCurrent(!showCurrent), className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700", tabIndex: -1, children: showCurrent ? (_jsx(EyeOff, { className: "w-4 h-4" })) : (_jsx(Eye, { className: "w-4 h-4" })) })] })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Nova Senha" }), _jsxs("div", { className: "relative", children: [_jsx("input", { type: showNew ? 'text' : 'password', name: "newPassword", value: formData.newPassword, onChange: handleInputChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all pr-10", placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", disabled: loading }), _jsx("button", { type: "button", onClick: () => setShowNew(!showNew), className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700", tabIndex: -1, children: showNew ? (_jsx(EyeOff, { className: "w-4 h-4" })) : (_jsx(Eye, { className: "w-4 h-4" })) })] })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Confirmar Nova Senha" }), _jsxs("div", { className: "relative", children: [_jsx("input", { type: showConfirm ? 'text' : 'password', name: "confirmPassword", value: formData.confirmPassword, onChange: handleInputChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all pr-10", placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", disabled: loading }), _jsx("button", { type: "button", onClick: () => setShowConfirm(!showConfirm), className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700", tabIndex: -1, children: showConfirm ? (_jsx(EyeOff, { className: "w-4 h-4" })) : (_jsx(Eye, { className: "w-4 h-4" })) })] })] }), _jsxs("div", { className: "flex gap-3 pt-4", children: [_jsx("button", { type: "button", onClick: onClose, disabled: loading, className: "flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all font-medium disabled:opacity-50", children: "Cancelar" }), _jsx("button", { type: "submit", disabled: loading, className: "flex-1 px-4 py-2 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all font-medium disabled:opacity-50 flex items-center justify-center gap-2", children: loading ? (_jsxs(_Fragment, { children: [_jsx("div", { className: "w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" }), "Alterando..."] })) : ('Alterar Senha') })] })] })] })] }));
}
