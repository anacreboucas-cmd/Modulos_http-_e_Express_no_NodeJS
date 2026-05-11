const express =  require("express") 
const app = express() // Cria a aplicação Express
const PORT = 8080 // Define a porta do servidor

// Cria a rota principal 
app.get('/', (req, res) => {

    // Envia uma mensagem de boas-vindas
    res.send('Bem-vindo ao servidor Express!');
});


// Cria a rota perfil
app.get('/perfil', (req, res) => {
    // Retorna um objeto JSON com nome e turma
    res.json({
        nome: 'Ana Clara',
        turma: 'Devald'
    });
});

// Cria uma rota de erro para páginas não encontradas
app.use((req, res) => {
res.status(404).send('Ops! Caminho não encontrado.');
});
 
// Faz o servidor iniciar na porta definida
app.listen(PORT, () => {

    // Mostra no terminal que o servidor está funcionando
    console.log(`Servidor Express rodando em http://localhost:${PORT}`);
});