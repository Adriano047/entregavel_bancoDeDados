

// PARTE 3 - DESAFIO E BONUS
// Projeto: Catalogo de E-commerce


db = db.getSiblingDB("ecommerce_db");

// 1. CONSULTA COM $elemMatch


// Busca produtos que possuam uma variacao
// com cor Preto e memoria 16GB
// dentro do mesmo subdocumento.

db.produtos.find({
    variacoes: {
        $elemMatch: {
            cor: "Preto",
            memoria: "16GB"
        }
    }
}).pretty();



// 2. BONUS - ANALISE DE DESEMPENHO

// Analisa a execucao da consulta utilizando
// explicitamente o indice de preco.

db.produtos.find({
    preco: {
        $gt: 300
    }
})
.hint({ preco: 1 })
.explain("executionStats");



// FIM DO PROJETO

