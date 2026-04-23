// Integração com Google Gemini AI para gerar acolhimentos personalizados
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_KEY || '';
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;
export async function generateAcolhimento(data) {
    if (!GEMINI_API_KEY) {
        console.warn('⚠️ VITE_GEMINI_KEY não configurada');
        return getDefaultAcolhimento(data);
    }
    try {
        // Mapear áreas para contextos específicos
        const areaMap = {
            ansiedade: "ansiedade e pânico",
            depressao: "depressão",
            relacionamentos: "relacionamentos",
            autoestima: "autoestima e confiança",
            estresse: "estresse e burnout",
            luto: "luto e perda",
            trauma: "trauma",
            outro: "dificuldades emocionais",
        };
        const areaFormatted = areaMap[data.area] || data.area;
        const prompt = `
Você é Dra. Glenda Marquez, psicóloga clínica experiente com 15+ anos de prática.
Especialista em ${areaFormatted}.
Sua abordagem: empatia genuína, validação emocional, confiança e esperança fundamentada.

═══════════════════════════════════════════════════════════════
INFORMAÇÕES DO CLIENTE:
Nome: ${data.name}
Principal Desafio: ${areaFormatted}
Relato Específico do Cliente:
"${data.description}"
═══════════════════════════════════════════════════════════════

CRIE UMA MENSAGEM DE ACOLHIMENTO PERSONALIZADA que:

1. **ABRA COM O NOME E RECONHECIMENTO ESPECÍFICO**: 
   - Use o nome ${data.name} de forma natural
   - Reconheça EXATAMENTE o que ele/ela compartilhou (cite trechos do relato)
   - Mostre que você leu com atenção cada detalhe

2. **VALIDE OS SENTIMENTOS COM ESPECIFICIDADE**:
   - Não seja genérico. Quanto a "${areaFormatted}", isso afeta especificamente:
   - Identifique emoções específicas mencionadas no relato
   - Normalize essas emoções como respostas compreensíveis

3. **DEMONSTRE EXPERIÊNCIA COM ESTE PROBLEMA**:
   - Cite brevemente o que você já viu melhorar em pessoas com ${areaFormatted}
   - Mencione 1-2 abordagens que você usa (TCC, mindfulness, técnicas de regulação emocional, etc)
   - Mas NÃO prometa resultados garantidos

4. **INSPIRE ESPERANÇA REALISTA**:
   - Transmita que mudanças significativas são possíveis
   - Deixe claro que será um processo colaborativo
   - Cite que muitas pessoas em situações similares encontraram alívio e transformação

5. **CRIE SEGURANÇA PSICOLÓGICA**:
   - Afirme que é um espaço 100% confidencial
   - Sem julgamentos, sem "certo ou errado"
   - A pessoa pode ser completamente autêntica

6. **DÊ DICAS PRÁTICAS IMEDIATAS** (Para lidar com a situação AGORA):
    - Baseado EXATAMENTE no que ${data.name} descreveu
    - Se ansiedade: técnicas de respiração, grounding, mindfulness rápido
    - Se depressão: movimento físico, rotina mínima, conexão social
    - Se relacionamento: comunicação prática, definição de limites
    - Se estresse/burnout: pausa, desconexão, autocuidado imediato
    - Se trauma/luto: segurança, validação, ressignificação
    - 2-3 ações concretas que a pessoa pode fazer NOS PRÓXIMOS DIAS
    - Linguagem prática: "Quando você sente X, tente fazer Y"

7. **TERMINE COM PRÓXIMOS PASSOS CLAROS**:
    - Convide para a avaliação inicial de forma acolhedora
    - Deixe claro que você está aqui para ajudar
    - Transmita otimismo e disposição

FORMATO:
- 5-7 parágrafos densos em empatia genuína
- Linguagem profissional mas acessível, nunca técnica demais
- Personalizado para ${data.name} e sua situação única
- Transmita calor humano, competência e confiança
- ZERO clichês, MÁXIMA autenticidade
- **INCLUA UM PARÁGRAFO ESPECÍFICO COM 2-3 DICAS PRÁTICAS IMEDIATAS**

Escreva a mensagem como se fosse um encontro pessoal onde você conhece essa pessoa pela primeira vez.
`;
        const response = await fetch(GEMINI_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: prompt,
                            },
                        ],
                    },
                ],
            }),
        });
        if (!response.ok) {
            console.error('❌ Erro na API Gemini - Status:', response.status, response.statusText);
            const errorBody = await response.text();
            console.error('❌ Resposta de erro:', errorBody);
            return getDefaultAcolhimento(data);
        }
        const result = await response.json();
        console.log('✅ Resposta Gemini completa:', JSON.stringify(result, null, 2));
        const acolhimento = result.candidates?.[0]?.content?.parts?.[0]?.text || getDefaultAcolhimento(data);
        if (acolhimento === getDefaultAcolhimento(data)) {
            console.warn('⚠️ Acolhimento não extraído, usando padrão');
        }
        else {
            console.log('✅ Acolhimento gerado pela IA com sucesso');
        }
        return acolhimento;
    }
    catch (error) {
        console.error('❌ Erro ao chamar Gemini:', error);
        return getDefaultAcolhimento(data);
    }
}
function getDefaultAcolhimento(data) {
    const areaMap = {
        ansiedade: "ansiedade",
        depressao: "depressão",
        relacionamentos: "relacionamentos",
        autoestima: "autoestima",
        estresse: "estresse",
        luto: "luto",
        trauma: "trauma",
        outro: "dificuldades emocionais",
    };
    const areaLabel = areaMap[data.area] || data.area;
    // Resposta mais personalizada baseada na área e descrição
    return `Olá ${data.name},

Obrigado por compartilhar comigo sobre seus desafios com ${areaLabel}. Li atentamente o que você descreveu: "${data.description.substring(0, 60)}..." e reconheço o peso do que você está vivenciando. Buscar ajuda neste momento requer coragem real, e estou genuinamente impressionada por você ter dado este passo.

O que você está sentindo faz total sentido. A ${areaLabel} é uma resposta humana real a situações desafiadoras, e você não está sozinho. Ao longo de anos de prática, vi muitas pessoas em situações similares encontrarem alívio significativo através de um trabalho consistente e apoio adequado.

Estarei aqui para acolhê-lo(a) e, juntos, encontraremos caminhos seguros e efetivos para restaurar seu bem-estar e qualidade de vida. Este é um espaço completamente seguro, sem julgamentos, onde sua vulnerabilidade é respeitada.

Estamos juntos nessa jornada. 💙`;
}
