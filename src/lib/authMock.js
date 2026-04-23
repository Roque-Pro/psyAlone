// Mock Auth para testar sem Supabase real
export const mockAuth = {
    session: null,
    user: null,
    signIn: async (email, password) => {
        if (email && password) {
            const mockUser = {
                id: 'mock-user-123',
                email: email,
            };
            localStorage.setItem('mockAuthUser', JSON.stringify(mockUser));
            mockAuth.user = mockUser;
            return { data: { user: mockUser }, error: null };
        }
        return { data: null, error: { message: 'Credenciais inválidas' } };
    },
    signOut: async () => {
        localStorage.removeItem('mockAuthUser');
        mockAuth.user = null;
        return { error: null };
    },
    getSession: async () => {
        const user = localStorage.getItem('mockAuthUser');
        if (user) {
            mockAuth.user = JSON.parse(user);
            return { data: { session: { user: mockAuth.user } } };
        }
        return { data: { session: null } };
    },
    onAuthStateChange: (callback) => {
        return {
            data: {
                subscription: {
                    unsubscribe: () => { },
                },
            },
        };
    },
};
