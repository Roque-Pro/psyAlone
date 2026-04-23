import express from 'express'
import db from './database.js'

const router = express.Router()

// ============ AUTH ============
router.post('/auth/signin', (req, res) => {
  const { email, password } = req.body
  const DEFAULT_PASSWORD = 'password123'

  try {
    const user = db.users.findByEmail(email)

    if (!user) {
      return res.status(401).json({ error: 'Email ou senha inválidos' })
    }

    // Aceita TANTO a senha padrão quanto a senha customizada
    const isValidPassword = password === DEFAULT_PASSWORD || password === user.password

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Email ou senha inválidos' })
    }

    res.json({
      data: { user: { id: user.id, email: user.email } },
      error: null,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/auth/signout', (req, res) => {
  res.json({ error: null })
})

router.get('/auth/session', (req, res) => {
  const userId = req.headers['x-user-id']

  if (!userId) {
    return res.json({ data: { session: null } })
  }

  try {
    const user = db.users.findById(userId)
    res.json({
      data: { session: user ? { user: { id: user.id, email: user.email } } : null },
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/auth/change-password', (req, res) => {
  const { userId, currentPassword, newPassword } = req.body

  try {
    const user = db.users.findById(userId)

    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado' })
    }

    if (user.password !== currentPassword) {
      return res.status(401).json({ error: 'Senha atual incorreta' })
    }

    const updatedUser = db.users.updatePassword(userId, newPassword)
    res.json({
      data: { user: { id: updatedUser.id, email: updatedUser.email } },
      error: null,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ DIAGNOSTICS ============
router.get('/diagnostics', (req, res) => {
  try {
    const assignedTo = req.query.assigned_to
    const diagnostics = db.diagnostics.getAll(assignedTo)
    res.json({ data: diagnostics, error: null })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/diagnostics', (req, res) => {
  const data = req.body

  try {
    console.log('📥 POST /diagnostics recebido:', data)
    const diagnostic = db.diagnostics.create(data)
    console.log('✅ Diagnostic criado:', diagnostic)
    res.status(201).json({ data: diagnostic, error: null })
  } catch (error) {
    console.error('❌ Erro ao criar diagnostic:', error)
    res.status(500).json({ error: error.message })
  }
})

router.patch('/diagnostics/:id', (req, res) => {
  const { id } = req.params
  const updates = req.body

  try {
    const diagnostic = db.diagnostics.update(id, updates)

    if (!diagnostic) {
      return res.status(404).json({ error: 'Not found' })
    }

    res.json({ data: diagnostic, error: null })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ BLOG POSTS ============
router.get('/blog_posts', (req, res) => {
  try {
    const published = req.query.published
    console.log('📚 GET /blog_posts - published filter:', published)
    const posts = db.blog_posts.getAll(published === 'true' ? true : published === 'false' ? false : undefined)
    console.log('📚 Posts retornados:', posts.length, posts)
    res.json({ data: posts, error: null })
  } catch (error) {
    console.error('❌ Erro ao listar posts:', error)
    res.status(500).json({ error: error.message })
  }
})

router.post('/blog_posts', (req, res) => {
  const data = req.body

  try {
    const post = db.blog_posts.create(data)
    res.status(201).json({ data: post, error: null })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.patch('/blog_posts/:id', (req, res) => {
  const { id } = req.params
  const updates = req.body

  try {
    const post = db.blog_posts.update(id, updates)

    if (!post) {
      return res.status(404).json({ error: 'Post não encontrado' })
    }

    res.json({ data: post, error: null })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.delete('/blog_posts/:id', (req, res) => {
  const { id } = req.params

  try {
    const deleted = db.blog_posts.delete(id)

    if (!deleted) {
      return res.status(404).json({ error: 'Post não encontrado' })
    }

    res.json({ data: deleted, error: null })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ PROFILES ============
router.get('/profiles/:id', (req, res) => {
  const { id } = req.params

  try {
    const profile = db.profiles.findById(id)

    if (!profile) {
      return res.status(404).json({ error: 'Not found' })
    }

    res.json({ data: profile, error: null })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ BLOG GENERATOR (IA) ============
router.post('/generate-blog-post', async (req, res) => {
  const { theme, phone, groqKey } = req.body

  console.log('✅ Gerando post com IA Groq para tema:', theme)

  if (!groqKey) {
    console.warn('⚠️ Gerando post em modo DEMO (offline)')
    const demoHtml = generateDemoPost(theme, phone)
    return res.json({ html: demoHtml, error: null })
  }

  const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

  try {
    const prompt = `Você é um especialista em criação de conteúdo premium para psicologia clínica com foco em autoridade, elegância e refinamento.

TAREFA: Crie um artigo blog de ALTO PADRÃO sobre: "${theme}"

OBRIGATÓRIO:
1. Gere APENAS HTML5 VÁLIDO E COMPLETO com CSS EMBUTIDO (NENHUMA referência a arquivos externos)
2. DOCTYPE, head, body, meta tags, TUDO já pronto para funcionar isolado
3. NUNCA coloque <link> para CSS ou referência a style.css
4. TODO o CSS deve estar em <style> tag dentro do <head>

DESIGN E VISUAL:
- Paleta: brancos puros (#ffffff), grays profissionais (#f9f9f9, #f0f0f0, #e8e8e8, #999, #666, #333, #1a1a1a)
- Typography: serif premium = 'Georgia', 'Garamond', 'Lora' (fallback: serif)
- Body font-size: 16px, line-height: 1.8, letter-spacing: 0.3px
- Heading font-weight: 600, letter-spacing: -0.3px
- Accent color sutil: #2c3e50 ou #34495e
- SEM CORES VIBRANTES, SEM ROSA/PINK, SEM EMOJIS

LAYOUT:
- Container: max-width 850px, margin 0 auto, padding 60px 40px
- Header: white background, border-bottom 1px #e8e8e8
- Article: white, padding 50px, border 1px #e8e8e8, subtle shadow (0 1px 3px rgba(0,0,0,0.04))
- Headings h2: color #2c3e50, border-bottom 2px #f0f0f0, padding-bottom 15px
- Images: border 1px #e8e8e8, box-shadow 0 2px 8px rgba(0,0,0,0.06)
- Paragraphs: margin-bottom 20px, color #444

CONTEÚDO E ESTRUTURA:
1. 4 seções: Introdução clara, Desenvolvimento detalhado com insights, Dados/evidências, Conclusão com CTA
2. Inclua 2-3 imagens Unsplash reais e relevantes ao tema
3. Use listas (<ul>/<li>) quando apropriado
4. Tone: profissional, empático, baseado em pesquisas
5. Sem exageros, sem sensacionalismos

BOTÕES CTA (Call-To-Action):
1. Estilo discreto:
   - display: inline-block
   - padding: 12px 28px
   - background: white
   - color: #2c3e50
   - border: 1px solid #ccc
   - border-radius: 2px
   - font-size: 15px
   - font-weight: 500
   - text-decoration: none
   - transition: all 0.3s ease
   - Hover: border-color #999, background #fafafa, shadow 0 3px 8px rgba(0,0,0,0.08)
2. Textos de CTA: "Agende sua Consulta Gratuita", "Conversar com Especialista"
3. Links WhatsApp: https://wa.me/${phone}?text=Olá%2C%20gostaria%20de%20saber%20mais
4. Máximo 2 CTAs bem distribuídos
5. Colocar em seção especial .cta-section com text-align center

MOBILE:
- Responsive básico com @media (max-width: 768px)
- Container padding 30px 20px
- Heading h1 font-size 2em
- Article padding 30px

VALIDAÇÃO FINAL:
- HTML deve abrir no navegador ISOLADO sem erros
- Sem referências a arquivos externos
- Sem scripts
- Sem iframes
- Sem dependências

Retorne APENAS o HTML completo, sem markdown, sem backticks, sem explicações. Pronto para copiar e colar no navegador.`

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${groqKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ Erro na API Groq - Status:', response.status)
      console.error('❌ Resposta:', errorText)
      return res.status(500).json({ error: 'Erro ao chamar API Groq: ' + response.status })
    }

    const result = await response.json()
    console.log('✅ Resposta Groq recebida')
    
    const html = result.choices?.[0]?.message?.content

    if (!html) {
      console.error('❌ HTML não foi gerado na resposta:', JSON.stringify(result))
      return res.status(500).json({ error: 'Falha ao gerar HTML - resposta inválida' })
    }

    console.log('✅ HTML gerado com sucesso')
    res.json({ html, error: null })
  } catch (error) {
    console.error('❌ Erro ao gerar post:', error.message)
    res.status(500).json({ error: 'Erro interno: ' + error.message })
  }
})

// Gerador de posts offline (demo/fallback)
function generateDemoPost(theme, phone) {
  const phoneLink = `https://wa.me/${phone}?text=Olá%2C%20gostaria%20de%20saber%20mais%20sobre%20${encodeURIComponent(theme)}`
  
  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Artigo sobre ${theme} - Aprenda estratégias eficazes com Dra Glenda Marquez">
    <meta property="og:title" content="${theme}">
    <meta property="og:description" content="Descubra como lidar com ${theme} e melhorar sua qualidade de vida">
    <title>${theme} - Psicologia Clínica</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
            font-family: 'Lora', 'Georgia', 'Garamond', serif;
            font-size: 16px;
            line-height: 1.8;
            color: #333;
            background: #fafafa;
            letter-spacing: 0.3px;
        }
        .container {
            max-width: 850px;
            margin: 0 auto;
            padding: 60px 40px;
        }
        header {
            background: white;
            padding: 60px 40px;
            text-align: center;
            margin-bottom: 60px;
            border-bottom: 1px solid #e8e8e8;
        }
        header h1 {
            font-size: 2.8em;
            color: #1a1a1a;
            margin-bottom: 15px;
            font-weight: 600;
            letter-spacing: -0.5px;
        }
        header p {
            font-size: 1.1em;
            color: #666;
            font-style: italic;
            margin: 0;
        }
        .image-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 30px;
            margin: 50px 0;
        }
        .image-grid img {
            width: 100%;
            height: 280px;
            object-fit: cover;
            border: 1px solid #e8e8e8;
            border-radius: 2px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.06);
            transition: box-shadow 0.3s ease;
        }
        .image-grid img:hover {
            box-shadow: 0 6px 12px rgba(0,0,0,0.1);
        }
        article {
            background: white;
            padding: 50px;
            border: 1px solid #e8e8e8;
            border-radius: 2px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.04);
        }
        article h2 {
            color: #2c3e50;
            margin: 45px 0 20px 0;
            font-size: 2em;
            font-weight: 600;
            letter-spacing: -0.3px;
            border-bottom: 2px solid #f0f0f0;
            padding-bottom: 15px;
        }
        article h2:first-child {
            margin-top: 0;
        }
        article h3 {
            color: #333;
            margin: 30px 0 15px 0;
            font-size: 1.4em;
            font-weight: 600;
        }
        article p {
            margin-bottom: 20px;
            color: #444;
            line-height: 1.9;
        }
        article ul, article ol {
            margin: 20px 0 20px 30px;
            line-height: 1.8;
        }
        article li {
            margin-bottom: 10px;
            color: #444;
        }
        article strong {
            color: #1a1a1a;
            font-weight: 600;
        }
        .insight-box {
            background: #f9f9f9;
            padding: 30px;
            border-left: 3px solid #2c3e50;
            border-radius: 2px;
            margin: 35px 0;
            line-height: 1.8;
        }
        .insight-box h3 {
            margin-top: 0;
            color: #2c3e50;
        }
        .cta-button {
            display: inline-block;
            padding: 12px 28px;
            margin: 8px 12px 8px 0;
            background: white;
            color: #2c3e50;
            text-decoration: none;
            font-weight: 500;
            border: 1px solid #ccc;
            border-radius: 2px;
            transition: all 0.3s ease;
            cursor: pointer;
            font-size: 15px;
            letter-spacing: 0.4px;
        }
        .cta-button:hover {
            border-color: #999;
            color: #1a1a1a;
            box-shadow: 0 3px 8px rgba(0,0,0,0.08);
            background: #fafafa;
        }
        .cta-button.primary {
            background: #2c3e50;
            color: white;
            border-color: #2c3e50;
        }
        .cta-button.primary:hover {
            background: #1a252f;
            border-color: #1a252f;
        }
        .cta-section {
            text-align: center;
            margin: 50px 0;
            padding: 40px 0;
            border-top: 1px solid #e8e8e8;
            border-bottom: 1px solid #e8e8e8;
        }
        footer {
            text-align: center;
            margin-top: 60px;
            padding-top: 40px;
            border-top: 1px solid #e8e8e8;
            color: #777;
            font-size: 14px;
            line-height: 1.8;
        }
        footer p {
            margin: 8px 0;
        }
        @media (max-width: 768px) {
            .container { padding: 30px 20px; }
            header { padding: 40px 20px; margin-bottom: 40px; }
            header h1 { font-size: 2em; }
            article { padding: 30px; }
            article h2 { font-size: 1.6em; }
            .image-grid { gap: 20px; }
            .cta-button { margin-bottom: 8px; }
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>${theme}</h1>
            <p>Seu caminho para o bem-estar emocional</p>
        </header>

        <div class="image-grid">
             <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0" alt="${theme}">
             <img src="https://images.unsplash.com/photo-1544367567-0d6fcffe7ef1?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0" alt="Bem-estar e qualidade de vida">
             <img src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0" alt="Psicoterapia profissional">
         </div>

         <article>
             <h2>Entendendo ${theme}</h2>
             <p>
                 ${theme} é uma experiência comum que afeta muitas pessoas em diferentes momentos de suas vidas. 
                 Compreender suas causas e aprender estratégias efetivas para gerenciá-lo é o primeiro passo 
                 para recuperar seu equilíbrio emocional e qualidade de vida.
             </p>

             <h2>Por Que Isso Importa?</h2>
             <p>
                 Quando deixamos ${theme.toLowerCase()} sem tratamento, ele pode impactar negativamente nossa saúde física, 
                 relacionamentos, trabalho e bem-estar geral. Por isso, buscar ajuda profissional é essencial.
             </p>

             <h2>Estratégias Práticas para Começar Hoje</h2>
             <p>Existem várias abordagens práticas que você pode implementar imediatamente:</p>
             <ul>
                 <li><strong>Respiração Consciente:</strong> Pratique a respiração profunda por 5 minutos diariamente</li>
                 <li><strong>Movimento Físico:</strong> Caminhe, estique-se ou pratique yoga regularmente</li>
                 <li><strong>Conexão Social:</strong> Converse com pessoas que você ama e confia</li>
                 <li><strong>Sono de Qualidade:</strong> Mantenha uma rotina regular de sono</li>
                 <li><strong>Apoio Profissional:</strong> Um psicólogo pode ajudá-lo a desenvolver estratégias personalizadas</li>
             </ul>

             <div class="insight-box">
                 <h3>Como a Psicoterapia Pode Ajudar</h3>
                 <p>
                     Com mais de 10 anos de experiência em psicologia clínica, a Dra. Glenda Marquez oferece 
                     abordagens comprovadas baseadas em evidências para ajudar você a superar ${theme.toLowerCase()} 
                     e alcançar seu melhor potencial.
                 </p>
             </div>

             <h2>Conclusão</h2>
             <p>
                 Você não está sozinho nessa jornada. Com o apoio adequado e estratégias efetivas, é possível 
                 superar ${theme.toLowerCase()} e viver uma vida mais plena e satisfatória. Dê o primeiro passo hoje.
             </p>

             <div class="cta-section">
                 <a href="${phoneLink}" class="cta-button primary">Agende sua Consulta Gratuita</a>
                 <a href="${phoneLink}" class="cta-button">Conversar com Especialista</a>
             </div>
         </article>

        <footer>
            <p>© 2026 Dra Glenda Marquez - Psicologia Clínica e Psicoterapia</p>
            <p>Atendimento Presencial e Online | Confidencialidade Garantida</p>
        </footer>
    </div>
</body>
</html>
  `
}

export default router
