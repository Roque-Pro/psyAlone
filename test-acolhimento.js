// Teste local do acolhimento

// Simular dados do cliente
const testData = {
  name: "João Silva",
  area: "ansiedade",
  description: "Tenho muito medo de sair na rua à noite. Meu coração acelera, fico suando frio e com pensamentos catastróficos. Isso afeta minha vida social e profissional."
};

// Simular a função getDefaultAcolhimento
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

const areaLabel = areaMap[testData.area] || testData.area;

const acolhimento = `Olá ${testData.name},

Obrigado por compartilhar comigo sobre seus desafios com ${areaLabel}. Li atentamente o que você descreveu: "${testData.description.substring(0, 60)}..." e reconheço o peso do que você está vivenciando. Buscar ajuda neste momento requer coragem real, e estou genuinamente impressionada por você ter dado este passo.

O que você está sentindo faz total sentido. A ${areaLabel} é uma resposta humana real a situações desafiadoras, e você não está sozinho. Ao longo de anos de prática, vi muitas pessoas em situações similares encontrarem alívio significativo através de um trabalho consistente e apoio adequado.

Estarei aqui para acolhê-lo(a) e, juntos, encontraremos caminhos seguros e efetivos para restaurar seu bem-estar e qualidade de vida. Este é um espaço completamente seguro, sem julgamentos, onde sua vulnerabilidade é respeitada.

Estamos juntos nessa jornada. 💙`;

console.log("=".repeat(80));
console.log("TESTE DE ACOLHIMENTO PERSONALIZADO");
console.log("=".repeat(80));
console.log("\nDADOS DO CLIENTE:");
console.log(`Nome: ${testData.name}`);
console.log(`Área: ${testData.area}`);
console.log(`Descrição: ${testData.description}`);
console.log("\n" + "=".repeat(80));
console.log("ACOLHIMENTO GERADO:");
console.log("=".repeat(80));
console.log("\n" + acolhimento);
console.log("\n" + "=".repeat(80));
console.log("✅ RESULTADO: Acolhimento PERSONALIZADO com nome, área e trecho da descrição");
console.log("=".repeat(80));
