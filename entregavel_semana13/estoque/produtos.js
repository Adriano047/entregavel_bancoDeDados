
// =========================================
// CONTEXTO ESTOQUE - MONGODB
// =========================================

// Seleciona o banco
use ERP_Estoque;

// Cria a coleção e insere produtos
db.produtos.insertMany([
    {
        nome: "Samsung Galaxy",
        categoria: "Eletrônicos",
        preco: 2500.00,
        quantidade: 15,

        especificacoes: {
            memoriaRAM: "8GB",
            armazenamento: "256GB",
            bateria: "5000mAh",
            tela: "6.7 polegadas"
        }
    },

    {
        nome: "Camiseta Básica",
        categoria: "Vestuário",
        preco: 59.90,
        quantidade: 40,

        especificacoes: {
            tamanho: "G",
            cor: "Preto",
            material: "Algodão"
        }
    }
]);

// Consultar todos os produtos
db.produtos.find();

// Consultar apenas produtos eletrônicos
db.produtos.find({
    categoria: "Eletrônicos"
});
