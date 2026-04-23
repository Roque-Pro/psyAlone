// Sistema que detecta se tem Supabase REAL, Servidor LOCAL ou usa MOCK
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
const useLocalServer = import.meta.env.VITE_USE_LOCAL_DB === 'true';
// Detecta qual modo usar
const hasRealSupabase = !useLocalServer &&
    supabaseUrl &&
    supabaseKey &&
    !supabaseUrl.includes('placeholder') &&
    supabaseUrl.includes('supabase.co');
const mode = useLocalServer
    ? '💾 SERVIDOR LOCAL'
    : hasRealSupabase
        ? '🔗 SUPABASE REAL'
        : '📱 MOCK LOCAL';
console.log(`🚀 Sistema iniciado em modo: ${mode}`);
// Importa Supabase APENAS se for real
let supabase = null;
if (hasRealSupabase) {
    import('./supabase').then((module) => {
        supabase = module.supabase;
        console.log('✅ Supabase importado com sucesso');
    });
}
// Importa API local se ativada
let localApi = null;
if (useLocalServer) {
    import('./localApi').then((module) => {
        localApi = module;
        console.log('✅ API local (servidor SQLite) importada com sucesso');
    });
}
export const auth = {
    async signIn(email, password) {
        // Aguarda até que localApi seja carregado
        while (useLocalServer && !localApi) {
            await new Promise(resolve => setTimeout(resolve, 50));
        }
        if (useLocalServer && localApi) {
            console.log('🔐 Tentando login no servidor local...');
            return localApi.auth.signIn(email, password);
        }
        if (hasRealSupabase && supabase) {
            console.log('🔐 Tentando login no Supabase real...');
            return supabase.auth.signInWithPassword({ email, password });
        }
        // MOCK
        console.log('🔐 Tentando login em MOCK mode...');
        const user = { id: 'user-' + Date.now(), email };
        localStorage.setItem('_auth_user', JSON.stringify(user));
        return { data: { user }, error: null };
    },
    async signOut() {
        while (useLocalServer && !localApi) {
            await new Promise(resolve => setTimeout(resolve, 50));
        }
        if (useLocalServer && localApi) {
            return localApi.auth.signOut();
        }
        if (hasRealSupabase && supabase) {
            return supabase.auth.signOut();
        }
        localStorage.removeItem('_auth_user');
        return { error: null };
    },
    async getSession() {
        while (useLocalServer && !localApi) {
            await new Promise(resolve => setTimeout(resolve, 50));
        }
        if (useLocalServer && localApi) {
            return localApi.auth.getSession();
        }
        if (hasRealSupabase && supabase) {
            return supabase.auth.getSession();
        }
        const user = localStorage.getItem('_auth_user');
        return { data: { session: user ? { user: JSON.parse(user) } : null } };
    },
    onAuthStateChange(callback) {
        if (useLocalServer && localApi) {
            return localApi.auth.onAuthStateChange(callback);
        }
        if (hasRealSupabase && supabase) {
            return supabase.auth.onAuthStateChange(callback);
        }
        return { data: { subscription: { unsubscribe: () => { } } } };
    },
};
export const db = {
    diagnostics: {
        async select(filters) {
            while (useLocalServer && !localApi) {
                await new Promise(resolve => setTimeout(resolve, 50));
            }
            if (useLocalServer && localApi) {
                console.log('📊 Lendo diagnostics do servidor local...', filters);
                return localApi.db.diagnostics.select(filters);
            }
            if (hasRealSupabase && supabase) {
                console.log('📊 Lendo diagnostics do Supabase...', filters);
                let query = supabase
                    .from('diagnostics')
                    .select('*');
                if (filters?.assigned_to) {
                    query = query.eq('assigned_to', filters.assigned_to);
                }
                return query.order('created_at', { ascending: false });
            }
            // MOCK
            console.log('📊 Lendo diagnostics do MOCK...');
            const stored = localStorage.getItem('mock_diagnostics');
            let data = stored ? JSON.parse(stored) : [];
            if (filters?.assigned_to) {
                data = data.filter((d) => d.assigned_to === filters.assigned_to);
            }
            return { data, error: null };
        },
        async insert(records) {
            while (useLocalServer && !localApi) {
                await new Promise(resolve => setTimeout(resolve, 50));
            }
            if (useLocalServer && localApi) {
                console.log('✅ Inserindo diagnostic no servidor local...', records);
                return localApi.db.diagnostics.insert(records);
            }
            if (hasRealSupabase && supabase) {
                console.log('✅ Inserindo diagnostic no Supabase...', records);
                const result = await supabase.from('diagnostics').insert(records);
                if (result.error) {
                    console.error('❌ Erro ao inserir:', result.error);
                }
                return result;
            }
            // MOCK
            console.log('✅ Inserindo diagnostic no MOCK...');
            const diagnostics = localStorage.getItem('mock_diagnostics')
                ? JSON.parse(localStorage.getItem('mock_diagnostics'))
                : [];
            const record = { ...records[0], id: 'diag-' + Date.now() };
            diagnostics.push(record);
            localStorage.setItem('mock_diagnostics', JSON.stringify(diagnostics));
            return { data: record, error: null };
        },
        async update(id, updates) {
            while (useLocalServer && !localApi) {
                await new Promise(resolve => setTimeout(resolve, 50));
            }
            if (useLocalServer && localApi) {
                console.log('🔄 Atualizando diagnostic no servidor local...');
                return localApi.db.diagnostics.update(id, updates);
            }
            if (hasRealSupabase && supabase) {
                console.log('🔄 Atualizando diagnostic no Supabase...');
                return supabase
                    .from('diagnostics')
                    .update(updates)
                    .eq('id', id);
            }
            // MOCK
            console.log('🔄 Atualizando diagnostic no MOCK...');
            const diagnostics = JSON.parse(localStorage.getItem('mock_diagnostics') || '[]');
            const idx = diagnostics.findIndex((d) => d.id === id);
            if (idx === -1)
                return { data: null, error: { message: 'Not found' } };
            diagnostics[idx] = { ...diagnostics[idx], ...updates };
            localStorage.setItem('mock_diagnostics', JSON.stringify(diagnostics));
            return { data: diagnostics[idx], error: null };
        },
    },
    blog_posts: {
        async select(filters) {
            while (useLocalServer && !localApi) {
                await new Promise(resolve => setTimeout(resolve, 50));
            }
            if (useLocalServer && localApi) {
                console.log('📚 Lendo blog_posts do servidor local...');
                return localApi.db.blog_posts.select(filters);
            }
            if (hasRealSupabase && supabase) {
                console.log('📚 Lendo blog_posts do Supabase...');
                let query = supabase.from('blog_posts').select('*');
                if (filters?.published !== undefined) {
                    query = query.eq('published', filters.published);
                }
                return query.order('created_at', { ascending: false });
            }
            // MOCK
            console.log('📚 Lendo blog_posts do MOCK...');
            const stored = localStorage.getItem('mock_blog_posts');
            let data = stored ? JSON.parse(stored) : [];
            if (filters?.published !== undefined) {
                data = data.filter((p) => p.published === filters.published);
            }
            return { data, error: null };
        },
        async insert(records) {
            while (useLocalServer && !localApi) {
                await new Promise(resolve => setTimeout(resolve, 50));
            }
            if (useLocalServer && localApi) {
                console.log('✅ Inserindo blog_post no servidor local...');
                return localApi.db.blog_posts.insert(records);
            }
            if (hasRealSupabase && supabase) {
                console.log('✅ Inserindo blog_post no Supabase...');
                return supabase.from('blog_posts').insert(records);
            }
            // MOCK
            console.log('✅ Inserindo blog_post no MOCK...');
            const posts = localStorage.getItem('mock_blog_posts')
                ? JSON.parse(localStorage.getItem('mock_blog_posts'))
                : [];
            const record = { ...records[0], id: 'blog-' + Date.now() };
            posts.push(record);
            localStorage.setItem('mock_blog_posts', JSON.stringify(posts));
            return { data: record, error: null };
        },
        async update(id, updates) {
            while (useLocalServer && !localApi) {
                await new Promise(resolve => setTimeout(resolve, 50));
            }
            if (useLocalServer && localApi) {
                console.log('✏️ Atualizando blog_post no servidor local...');
                return localApi.db.blog_posts.update(id, updates);
            }
            if (hasRealSupabase && supabase) {
                console.log('✏️ Atualizando blog_post no Supabase...');
                return supabase.from('blog_posts').update(updates).eq('id', id);
            }
            // MOCK
            console.log('✏️ Atualizando blog_post no MOCK...');
            const posts = localStorage.getItem('mock_blog_posts')
                ? JSON.parse(localStorage.getItem('mock_blog_posts'))
                : [];
            const index = posts.findIndex((p) => p.id === id);
            if (index === -1)
                return { data: null, error: 'Post não encontrado' };
            posts[index] = { ...posts[index], ...updates };
            localStorage.setItem('mock_blog_posts', JSON.stringify(posts));
            return { data: posts[index], error: null };
        },
        async delete(id) {
            while (useLocalServer && !localApi) {
                await new Promise(resolve => setTimeout(resolve, 50));
            }
            if (useLocalServer && localApi) {
                console.log('🗑️ Deletando blog_post no servidor local...');
                return localApi.db.blog_posts.delete(id);
            }
            if (hasRealSupabase && supabase) {
                console.log('🗑️ Deletando blog_post no Supabase...');
                return supabase.from('blog_posts').delete().eq('id', id);
            }
            // MOCK
            console.log('🗑️ Deletando blog_post no MOCK...');
            const posts = localStorage.getItem('mock_blog_posts')
                ? JSON.parse(localStorage.getItem('mock_blog_posts'))
                : [];
            const index = posts.findIndex((p) => p.id === id);
            if (index === -1)
                return { data: null, error: 'Post não encontrado' };
            const deleted = posts.splice(index, 1)[0];
            localStorage.setItem('mock_blog_posts', JSON.stringify(posts));
            return { data: deleted, error: null };
        },
    },
    profiles: {
        async select(id) {
            while (useLocalServer && !localApi) {
                await new Promise(resolve => setTimeout(resolve, 50));
            }
            if (useLocalServer && localApi) {
                console.log('👤 Lendo profile do servidor local...');
                return localApi.db.profiles.select(id);
            }
            if (hasRealSupabase && supabase) {
                console.log('👤 Lendo profile do Supabase...');
                return supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', id)
                    .single();
            }
            // MOCK
            console.log('👤 Lendo profile do MOCK...');
            return {
                data: {
                    id,
                    name: 'Dra Glenda Marquez',
                    email: 'dra@example.com',
                    role: 'PSYCHOLOGIST',
                },
                error: null,
            };
        },
    },
};
