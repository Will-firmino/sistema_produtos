// listarProdutos 
// buscarProdutoPorId
// criarProduto
// atualizarProduto
// deletarProduto

// Um array chamado produtos, que vai armazenar os objetos dos produtos 
let produtos = [
    {id: 1, nome: "Mouse Gamer", preco: 150},
    {id: 2, nome: "Teclado Mecânico", preco: 250},
];

// Listar todos os produtos - listarProdutos 
function listarProdutos(req, res) { 
    req.json(produtos); // Retorna todos os produtos em forma json
}

// Busca produto por id - buscarProdutoPorId
function buscarProdutoPorId(req, res) {
    const id = parseInt(req.params.id); // Pega o id que vem da url e converte de texto para número.
    const produto = produtos.find((p) => p.id === id); // Procura no array produtos o produto(p) cujo id seja igual ao id informado.

    if(!produto) {
        return res.status(404).json( {mensagem: "Produto não encontrado"});
    }

    res.json(produto); // Retorna o produto encontrado no formato json.
}