import { createClient } from '@supabase/supabase-js';
const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();
console.log('🔍 DEBUG - VITE_SUPABASE_URL:', supabaseUrl ? '✓ Carregado' : '✗ VAZIO');
console.log('🔍 DEBUG - VITE_SUPABASE_ANON_KEY:', supabaseAnonKey ? '✓ Carregado' : '✗ VAZIO');
let supabase;
try {
    if (supabaseUrl && supabaseAnonKey) {
        console.log('✅ Supabase configurado com credenciais reais');
        supabase = createClient(supabaseUrl, supabaseAnonKey);
    }
    else {
        console.warn('⚠️ Supabase não configurado. Usando modo DEMO.');
        console.warn('Para usar com banco real, configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no .env.local');
        supabase = createClient('https://placeholder.supabase.co', 'placeholder-key');
    }
}
catch (err) {
    console.error('Erro ao inicializar Supabase:', err);
    supabase = createClient('https://placeholder.supabase.co', 'placeholder-key');
}
export { supabase };
