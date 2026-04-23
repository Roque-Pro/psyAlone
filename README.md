# Plataforma de Gerenciamento de Prática Psicológica

Uma aplicação web completa para psicólogos gerenciarem sua prática, pacientes, agendamentos, sessões clínicas e conteúdo educativo.

## 🎯 Tecnologias

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS
- **Backend**: Supabase (PostgreSQL + Auth)
- **State Management**: React Query
- **UI Components**: Lucide React Icons
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion
- **Notifications**: Sonner Toast

## 📋 Funcionalidades

### Autenticação
- ✅ Login/Registro com Supabase Auth
- ✅ Roles: PSYCHOLOGIST, PATIENT, ADMIN
- ✅ Proteção de rotas

### Área do Psicólogo
- ✅ Dashboard com pacientes
- ✅ CRM de Pacientes
- ✅ Blog Admin (criar/editar/publicar artigos)
- ✅ Integração com Supabase

### Área Pública
- ✅ Landing Page
- ✅ Blog Público
- ✅ Formulário de Avaliação Inicial Gratuita

## 🚀 Como Começar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Instalar dependências
npm install

# Criar arquivo .env com as variáveis do Supabase
# VITE_SUPABASE_URL=sua_url
# VITE_SUPABASE_ANON_KEY=sua_chave

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 📁 Estrutura de Pastas

```
src/
├── components/       # Componentes reutilizáveis
├── hooks/           # Custom hooks
├── pages/           # Páginas da aplicação
├── types/           # Tipos TypeScript
├── lib/             # Utilitários e config
├── services/        # Serviços da API
├── App.tsx          # Componente raiz
├── main.tsx         # Entrada da aplicação
└── index.css        # Estilos globais
```

## 🎨 Cores

- **Rose/Pink**: #FF6B9D, #FF1493
- **Purple**: #9333EA
- **Gradientes**: rose → pink → purple

## 📚 Próximos Passos

1. ✅ Estrutura base (components, pages, hooks, types)
2. ✅ Autenticação com Supabase
3. ✅ Sidebar simplificado (Pacientes + Blog)
4. ✅ CRM de Pacientes (básico)
5. ✅ Blog Admin (básico)
6. ✅ Blog público
7. ✅ Landing page com formulário de avaliação
8. ⏳ Sistema de agendamentos
9. ⏳ Registro de sessões clínicas
10. ⏳ Escalas clínicas
11. ⏳ Gerenciamento de faturas
12. ⏳ Sistema de mensagens
13. ⏳ Disponibilidade de horários
14. ⏳ Integração Jitsi para videochamadas

## 📝 Variáveis de Ambiente

```env
VITE_SUPABASE_URL=sua_url_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_supabase
```

## 🤝 Contribuindo

Este é um projeto privado. Para contribuições, entre em contato.

## 📄 Licença

Privado - Todos os direitos reservados.
