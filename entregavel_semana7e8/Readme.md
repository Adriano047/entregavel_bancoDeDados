
# Catalogo de E-commerce - MongoDB

## Sobre o projeto

Este projeto tem como objetivo aplicar conceitos de bancos
de dados NoSQL orientados a documentos utilizando MongoDB.

Foi desenvolvido um catalogo de produtos de e-commerce,
explorando arrays, subdocumentos, indices e consultas.

## Tecnologias utilizadas

- MongoDB
- MongoDB Shell (mongosh)
- JavaScript

## Estrutura do projeto

```text
mongodb-ecommerce/
│
├── 01-criacao-insercao.js
├── 02-indices-consultas.js
├── 03-desafio-elemmatch.js
└── README.md
```

## Parte 1 - Criacao e insercao de dados

Foi criado o banco de dados `ecommerce_db` e a colecao
`produtos`.

Foram inseridos cinco documentos utilizando o comando
`insertMany()`.

Cada documento possui:

- Informacoes do produto.
- Array de tags.
- Subdocumento fabricante.
- Array de variacoes contendo subdocumentos.

## Parte 2 - Indices e consultas

Foram criados dois tipos de indices:

**Indice simples:**

Criado no campo `preco`, permitindo otimizar consultas
relacionadas aos valores dos produtos.

**Indice de texto:**

Criado nos campos `nome` e `descricao`, permitindo
realizar pesquisas textuais.

### Consultas realizadas

1. Consulta com operadores de comparacao `$gt` e `$lt`.
2. Consulta buscando valores dentro do array `tags`.
3. Consulta textual utilizando `$text` e `$search`.

## Parte 3 - Desafio

Foi utilizada a operacao `$elemMatch` para encontrar
produtos que possuem uma variacao com cor Preto
e memoria 16GB no mesmo subdocumento.

### Bonus

Foi utilizado o metodo `explain("executionStats")`
para analisar o desempenho de uma consulta.

A propriedade `totalKeysExamined` permite verificar
quantas chaves do indice foram examinadas.

O metodo `hint()` foi utilizado para solicitar
explicitamente o indice de preco.

## Parte 4 - Reflexao

### Qual a diferenca entre Embedding e Referencing?

No MongoDB, Embedding e Referencing sao duas formas
de organizar e relacionar documentos.

**Embedding (incorporacao)**

Consiste em armazenar dados relacionados dentro do
proprio documento, utilizando subdocumentos ou arrays.

Essa abordagem e indicada quando as informacoes sao
frequentemente consultadas juntas e nao precisam ser
compartilhadas entre muitos documentos.

Exemplo em um e-commerce:

Um produto pode armazenar diretamente as informacoes
do fabricante, como nome e pais de origem.

**Referencing (referenciamento)**

Consiste em armazenar uma referencia, geralmente um
identificador ObjectId, para outro documento em uma
colecao diferente.

Essa abordagem e indicada quando existem dados
compartilhados entre varios documentos, relacionamentos
muitos-para-muitos ou informacoes que mudam frequentemente.

Exemplo em um e-commerce:

Diversos produtos podem referenciar uma mesma categoria
por meio do seu identificador. Assim, nao e necessario
duplicar todas as informacoes da categoria em cada produto.

**Conclusao**

Embedding facilita o acesso a informacoes relacionadas
em uma unica consulta, enquanto Referencing permite
maior reutilizacao e evita duplicacao de dados.

A escolha depende da estrutura dos dados, da frequencia
de leitura e atualizacao e dos relacionamentos existentes.

## Como executar

Com o MongoDB Server em funcionamento, abra o terminal
na pasta do projeto e execute os arquivos na seguinte ordem:

```bash
mongosh --file 01-criacao-insercao.js
mongosh --file 02-indices-consultas.js
mongosh --file 03-desafio-elemmatch.js
```
