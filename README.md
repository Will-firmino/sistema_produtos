# COMANDOS UTILIZADOS NO PROJETO api-produto

1. npm init -y -> Cria o arquivo [package.json], o `rg do projeto`.
2. npm install express -> Instala o framework express.
3. npm install nodemon --save-dev ->Faz com que o servidor reinicie automaticamente quando o código é alterado.
4. node server.js -> Roda o servidor com o arquivo server.js.

# ESTRUTURA DO PROJETO
-sistema
--node_modules
--package-lock.json
--package.json
--README.md
--server.js

# IDEIA DO PROJETO
-> Criar uma API simples em `node.js` + `express` para cadastrar, listar, buscar, atualizar e remover produtos.

* Criação do servidor
* rotas
* controllers
* organização das pastas
* operação CRUD
* uso de JSON
* teste no navegador 

## Rotas
GET -> listarProdutos, buscarProdutoPorId
POST -> criarProduto
PUT -> atualizarProduto
DELETE -> deletarProduto

[Frontend] -> [Backend]
[Backend] -> [Frontend]

## Controllers
listarProdutos 
buscarProdutoPorId
criarProduto
atualizarProduto
deletarProduto