
// PARTE 1 - CRIACAO E INSERCAO DE DADOS
// Projeto: Catalogo de E-commerce

// Seleciona o banco de dados
db = db.getSiblingDB("ecommerce_db");

// Cria ou acessa a colecao
db.createCollection("produtos");

// Insere os produtos
db.produtos.insertMany([

    {
        nome: "Notebook Gamer Lenovo",
        preco: 4500,
        descricao: "Notebook gamer com alto desempenho para jogos e trabalho.",
        estoque: 15,

        tags: ["gamer", "notebook", "eletronicos"],

        fabricante: {
            nome: "Lenovo",
            pais: "China"
        },

        variacoes: [
            {
                cor: "Preto",
                memoria: "16GB",
                armazenamento: "512GB"
            },
            {
                cor: "Branco",
                memoria: "32GB",
                armazenamento: "1TB"
            }
        ]
    },

    {
        nome: "Mouse Gamer Logitech",
        preco: 250,
        descricao: "Mouse gamer com sensor optico de alta precisao.",
        estoque: 40,

        tags: ["gamer", "acessorios", "perifericos"],

        fabricante: {
            nome: "Logitech",
            pais: "Suica"
        },

        variacoes: [
            {
                cor: "Preto",
                memoria: "N/A",
                armazenamento: "N/A"
            },
            {
                cor: "Branco",
                memoria: "N/A",
                armazenamento: "N/A"
            }
        ]
    },

    {
        nome: "Teclado Mecanico Redragon",
        preco: 350,
        descricao: "Teclado mecanico com iluminacao RGB.",
        estoque: 25,

        tags: ["teclado", "gamer", "perifericos"],

        fabricante: {
            nome: "Redragon",
            pais: "China"
        },

        variacoes: [
            {
                cor: "Preto",
                memoria: "N/A",
                armazenamento: "N/A"
            },
            {
                cor: "Branco",
                memoria: "N/A",
                armazenamento: "N/A"
            }
        ]
    },

    {
        nome: "Monitor Samsung 27",
        preco: 1800,
        descricao: "Monitor de alta resolucao para jogos e produtividade.",
        estoque: 12,

        tags: ["monitor", "eletronicos", "gamer"],

        fabricante: {
            nome: "Samsung",
            pais: "Coreia do Sul"
        },

        variacoes: [
            {
                cor: "Preto",
                memoria: "N/A",
                armazenamento: "N/A"
            }
        ]
    },

    {
        nome: "Headset HyperX",
        preco: 600,
        descricao: "Headset com audio imersivo e microfone integrado.",
        estoque: 30,

        tags: ["audio", "headset", "gamer"],

        fabricante: {
            nome: "HyperX",
            pais: "Estados Unidos"
        },

        variacoes: [
            {
                cor: "Preto",
                memoria: "N/A",
                armazenamento: "N/A"
            },
            {
                cor: "Azul",
                memoria: "N/A",
                armazenamento: "N/A"
            }
        ]
    }

]);

// Exibe todos os produtos cadastrados
db.produtos.find().pretty();
