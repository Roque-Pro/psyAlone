// Mock Database para testar sem Supabase real
const STORAGE_KEY_DIAGNOSTICS = 'mock_diagnostics';
const STORAGE_KEY_BLOG = 'mock_blog_posts';
const STORAGE_KEY_PROFILES = 'mock_profiles';
// Dados iniciais
const initialDiagnostics = [
    {
        id: '1',
        name: 'Maria Silva',
        email: 'maria@email.com',
        phone: '(11) 98765-4321',
        area: 'ansiedade',
        description: 'Tenho sentido muita ansiedade no trabalho ultimamente',
        status: 'new',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
];
const initialProfiles = [
    {
        id: 'mock-user-123',
        email: 'dra@email.com',
        name: 'Dra Glenda Marquez',
        role: 'PSYCHOLOGIST',
        verified: true,
    },
];
export const mockDatabase = {
    // Diagnósticos
    getDiagnostics: async () => {
        const data = localStorage.getItem(STORAGE_KEY_DIAGNOSTICS);
        return {
            data: data ? JSON.parse(data) : initialDiagnostics,
            error: null,
        };
    },
    insertDiagnostic: async (diagnostic) => {
        const diagnostics = JSON.parse(localStorage.getItem(STORAGE_KEY_DIAGNOSTICS) || JSON.stringify(initialDiagnostics));
        const newDiagnostic = {
            ...diagnostic,
            id: Date.now().toString(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };
        diagnostics.push(newDiagnostic);
        localStorage.setItem(STORAGE_KEY_DIAGNOSTICS, JSON.stringify(diagnostics));
        return { data: newDiagnostic, error: null };
    },
    updateDiagnostic: async (id, updates) => {
        const diagnostics = JSON.parse(localStorage.getItem(STORAGE_KEY_DIAGNOSTICS) || JSON.stringify(initialDiagnostics));
        const index = diagnostics.findIndex((d) => d.id === id);
        if (index === -1)
            return { data: null, error: { message: 'Not found' } };
        diagnostics[index] = {
            ...diagnostics[index],
            ...updates,
            updated_at: new Date().toISOString(),
        };
        localStorage.setItem(STORAGE_KEY_DIAGNOSTICS, JSON.stringify(diagnostics));
        return { data: diagnostics[index], error: null };
    },
    // Blog Posts
    getBlogPosts: async (published) => {
        const data = localStorage.getItem(STORAGE_KEY_BLOG);
        const posts = data ? JSON.parse(data) : [];
        if (published !== undefined) {
            return {
                data: posts.filter((p) => p.published === published),
                error: null,
            };
        }
        return { data: posts, error: null };
    },
    insertBlogPost: async (post) => {
        const posts = JSON.parse(localStorage.getItem(STORAGE_KEY_BLOG) || '[]');
        const newPost = {
            ...post,
            id: Date.now().toString(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };
        posts.push(newPost);
        localStorage.setItem(STORAGE_KEY_BLOG, JSON.stringify(posts));
        return { data: newPost, error: null };
    },
    // Profiles
    getProfile: async (id) => {
        const profiles = JSON.parse(localStorage.getItem(STORAGE_KEY_PROFILES) || JSON.stringify(initialProfiles));
        const profile = profiles.find((p) => p.id === id);
        return { data: profile, error: profile ? null : { message: 'Not found' } };
    },
};
