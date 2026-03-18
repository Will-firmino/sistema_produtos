const express = require('express') // Importa o express(biblioteca) para a criação do servidor
const app = express() // A aplicação Express - nosso servidor

//const produtoRoutes = require('./routes/produtoRoutes')
// Importa o arquivo de rotas do produto

app.use(express.json()) // Middleware que permite o servidor endenter JSON no corpo da requisição.

// Define uma rota get para ser usada na raiz do projeto
app.get('/', (req,res) => {
    res.send('API  de produtos funcionando 🚀')
})

module.exports = app // Exporta a aplicação para ser usada no server.js