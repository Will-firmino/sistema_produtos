// GET -> listarProdutos, buscarProdutoPorId
// POST -> criarProduto
// PUT -> atualizarProduto
// DELETE -> deletarProduto
const express = require('express')  // Importa o Express 
const router = express.Router()     // Cria um mini-servidor de rotas

//GET -> listarProdutos
router.get('/', listarProdutos) // Listar todos os produtos quando alguem acessar a página home.

//GET -> buscarProdutoPorId
router.get('/:id', buscarProdutoPorId) //Buscar produto por id. 
// :id -> é um parâmetro dinâmico (ex: produtos/1) -> devolve o produto 1.

// POST -> criarProduto
router.post('/:id', criarProduto) // Cadastra o produto -> Cria um novo produto usando os dados do body (req.body)

// PUT -> atualizarProduto
router.put('/:id', atualizarProduto) // Atualiza o produto. Ex: Atualiza o produto com o id=1.

// DELETE -> deletarProduto
router.delete('/:id', deletarProduto) // Remove o produto. Ex: Remove o produto com o id=1.

module.exports = router             // Exportando o router para ser usado no nosso app.js
