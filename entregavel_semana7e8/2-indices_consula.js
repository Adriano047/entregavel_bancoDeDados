
// PARTE 2 - INDICES E CONSULTAS
// Projeto: Catalogo de E-commerce

db = db.getSiblingDB("ecommerce_db");

// 1. INDICE SIMPLES
// Indice crescente no campo preco
db.produtos.createIndex({ preco: 1 });


// 2. INDICE DE TEXTO

// Permite pesquisar nos campos nome e descricao
db.produtos.createIndex({
    nome: "text",
    descricao: "text"
});


// 3. CONSULTAS

// CONSULTA 1: Operadores de comparacao
// Busca produtos com preco maior que 300 e menor que 2000.

db.produtos.find({
    preco: {
        $gt: 300,
        $lt: 2000
    }
}).pretty();


// CONSULTA 2: Busca dentro de um array
// Busca produtos que possuem a tag "gamer".

db.produtos.find({
    tags: "gamer"
}).pretty();


// CONSULTA 3: Busca utilizando indice de texto
// Pesquisa a palavra "notebook" nos campos nome e descricao.

db.produtos.find({
    $text: {
        $search: "notebook"
    }
}).pretty();
