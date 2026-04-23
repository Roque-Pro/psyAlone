const theme = "Ansiedade no trabalho"
const phone = "5511999999999"

const phoneLink = `https://wa.me/${phone}?text=Olá%2C%20gostaria%20de%20saber%20mais%20sobre%20${encodeURIComponent(theme)}`

const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${theme} - Psicologia Clínica</title>
</head>
<body>
    <div class="image-grid">
        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0" alt="${theme}">
        <img src="https://images.unsplash.com/photo-1544367567-0d6fcffe7ef1?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0" alt="Bem-estar">
        <img src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0" alt="Psicologia">
    </div>
</body>
</html>
`

console.log("===== HTML GERADO =====")
console.log(html)

// Testar extração de primeira imagem
const imgMatch = html.match(/<img[^>]+src=["']([^"']+)["']/i)
console.log("\n===== PRIMEIRA IMAGEM EXTRAÍDA =====")
console.log(imgMatch ? imgMatch[1] : 'NENHUMA IMAGEM ENCONTRADA')
