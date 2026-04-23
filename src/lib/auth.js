// Sistema de autenticação MOCK (sem Supabase)
class MockAuth {
    constructor() {
        Object.defineProperty(this, "user", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: null
        });
    }
    async signIn(email, password) {
        console.log(`✅ [MOCK AUTH] Login: ${email}`);
        const user = {
            id: 'mock-' + Date.now(),
            email,
        };
        this.user = user;
        localStorage.setItem('mock_auth_user', JSON.stringify(user));
        return { data: { user }, error: null };
    }
    async signOut() {
        console.log(`✅ [MOCK AUTH] Logout`);
        this.user = null;
        localStorage.removeItem('mock_auth_user');
        return { error: null };
    }
    async getSession() {
        const stored = localStorage.getItem('mock_auth_user');
        if (stored) {
            this.user = JSON.parse(stored);
            return {
                data: { session: { user: this.user } },
            };
        }
        return { data: { session: null } };
    }
    onAuthStateChange(callback) {
        return {
            data: {
                subscription: {
                    unsubscribe: () => { },
                },
            },
        };
    }
}
export const authClient = new MockAuth();
