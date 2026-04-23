import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '@/lib/db';
const AuthContext = createContext(undefined);
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const { data } = await auth.getSession();
                if (data?.session?.user) {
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
            }
            catch (err) {
                console.error('Erro ao carregar sessão:', err);
            }
            finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);
    return (_jsx(AuthContext.Provider, { value: { user, loading, userId: user?.id || null }, children: children }));
}
export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        // Fallback se contexto não disponível
        return {
            user: null,
            loading: false,
            userId: null,
        };
    }
    return context;
}
