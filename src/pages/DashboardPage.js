import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '@/lib/db';
import { toast } from 'sonner';
import { Heart, LogOut, Menu, X, Users, BookOpen, Settings } from 'lucide-react';
import { BlogEditor } from '@/components/dashboard/BlogEditor';
import { PatientsCRM } from '@/components/dashboard/PatientsCRM';
import { ChangePasswordModal } from '@/components/ChangePasswordModal';
export function DashboardPage() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('crm');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    useEffect(() => {
        checkAuth();
    }, []);
    const checkAuth = async () => {
        try {
            const { data } = await auth.getSession();
            if (!data.session) {
                navigate('/login');
                return;
            }
            setUser({
                id: data.session.user.id,
                name: 'Dra Glenda Marquez',
                email: data.session.user.email || 'dra@email.com',
                role: 'PSYCHOLOGIST',
                verified: true,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            });
        }
        catch (err) {
            console.error('Erro ao carregar perfil:', err);
            navigate('/login');
        }
        finally {
            setLoading(false);
        }
    };
    const handleLogout = async () => {
        try {
            await auth.signOut();
            toast.success('Deslogado com sucesso');
            navigate('/');
        }
        catch (err) {
            toast.error('Erro ao deslogar');
        }
    };
    if (loading) {
        return (_jsx("div", { className: "min-h-screen bg-gradient-to-br from-rose-50 to-pink-50 flex items-center justify-center", children: _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4" }), _jsx("p", { className: "text-gray-600", children: "Carregando painel..." })] }) }));
    }
    return (_jsxs("div", { className: "min-h-screen bg-gray-50 flex", children: [sidebarOpen && (_jsx("div", { className: "fixed inset-0 bg-black/50 z-30 md:hidden", onClick: () => setSidebarOpen(false) })), _jsxs("aside", { className: `fixed inset-y-0 left-0 z-40 w-64 bg-gradient-to-b from-gray-900 to-gray-800 transform transition-all duration-300 md:sticky md:top-0 md:h-screen md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`, children: [_jsxs("div", { className: "h-20 flex items-center gap-3 px-6 border-b border-gray-700", children: [_jsx("div", { className: "p-2 bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg", children: _jsx(Heart, { className: "w-6 h-6 text-white", fill: "currentColor" }) }), _jsxs("div", { children: [_jsx("p", { className: "font-playfair text-lg font-bold text-white", children: "Painel" }), _jsx("p", { className: "text-xs text-gray-400", children: "Consult\u00F3rio" })] })] }), _jsxs("nav", { className: "flex-1 p-6 space-y-2", children: [_jsxs("button", { onClick: () => {
                                    setActiveTab('crm');
                                    setSidebarOpen(false);
                                }, className: `w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${activeTab === 'crm'
                                    ? 'bg-rose-500 text-white shadow-lg'
                                    : 'text-gray-300 hover:bg-gray-700'}`, children: [_jsx(Users, { className: "w-5 h-5" }), _jsx("span", { children: "CRM Pacientes" })] }), _jsxs("button", { onClick: () => {
                                    setActiveTab('blog');
                                    setSidebarOpen(false);
                                }, className: `w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${activeTab === 'blog'
                                    ? 'bg-rose-500 text-white shadow-lg'
                                    : 'text-gray-300 hover:bg-gray-700'}`, children: [_jsx(BookOpen, { className: "w-5 h-5" }), _jsx("span", { children: "Blog" })] })] }), _jsxs("div", { className: "border-t border-gray-700 p-6 space-y-4", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-12 h-12 rounded-full bg-gradient-to-r from-rose-400 to-pink-400 flex items-center justify-center flex-shrink-0", children: _jsx("span", { className: "text-white font-bold text-lg", children: user?.name?.charAt(0).toUpperCase() }) }), _jsxs("div", { className: "text-sm min-w-0", children: [_jsx("p", { className: "text-gray-300 text-xs", children: "Conectada como" }), _jsx("p", { className: "text-white font-medium truncate", children: user?.name })] })] }), _jsxs("button", { onClick: () => setIsPasswordModalOpen(true), className: "w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 hover:text-blue-300 rounded-lg font-medium transition-colors", children: [_jsx(Settings, { className: "w-4 h-4" }), "Alterar Senha"] }), _jsxs("button", { onClick: handleLogout, className: "w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 hover:text-red-300 rounded-lg font-medium transition-colors", children: [_jsx(LogOut, { className: "w-4 h-4" }), "Sair"] })] })] }), _jsxs("div", { className: "flex-1 flex flex-col min-h-screen overflow-hidden", children: [_jsxs("header", { className: "h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-2xl font-playfair font-bold text-gray-900", children: activeTab === 'crm' ? 'CRM de Pacientes' : 'Blog' }), _jsx("p", { className: "text-sm text-gray-500", children: activeTab === 'crm'
                                            ? 'Gerencie avaliações e pacientes'
                                            : 'Crie e publique artigos' })] }), _jsx("button", { onClick: () => setSidebarOpen(!sidebarOpen), className: "md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors", children: sidebarOpen ? (_jsx(X, { className: "w-6 h-6 text-gray-900" })) : (_jsx(Menu, { className: "w-6 h-6 text-gray-900" })) })] }), _jsx("main", { className: "flex-1 overflow-y-auto p-4 md:p-8", children: _jsxs("div", { className: "max-w-7xl mx-auto", children: [activeTab === 'crm' && _jsx(PatientsCRM, {}), activeTab === 'blog' && _jsx(BlogEditor, {})] }) })] }), user && (_jsx(ChangePasswordModal, { isOpen: isPasswordModalOpen, onClose: () => setIsPasswordModalOpen(false), userId: user.id }))] }));
}
