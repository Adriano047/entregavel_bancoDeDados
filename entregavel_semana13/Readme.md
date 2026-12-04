# ERP Simplificado – Arquitetura com Persistência Poliglota

## 1. Introdução

Este projeto apresenta a arquitetura de um sistema ERP simplificado, dividido em três contextos de negócio: Vendas, Estoque e Financeiro.

Cada contexto utiliza um Sistema Gerenciador de Banco de Dados (SGBD) diferente, escolhido de acordo com suas necessidades de armazenamento, consistência, desempenho e flexibilidade.

A arquitetura utiliza o conceito de **Polyglot Persistence (Persistência Poliglota)**, no qual diferentes tecnologias de banco de dados trabalham em conjunto dentro de um mesmo sistema.

### Tecnologias utilizadas

| Contexto | Banco de dados | Modelo |
|---|---|---|
| Financeiro | PostgreSQL | Relacional |
| Estoque | MongoDB | NoSQL – Documentos |
| Vendas | Redis | NoSQL – Chave-Valor |

---

## 2. Parte 1 – Arquitetura e Contextos

### 2.1 Contexto Financeiro

**Banco escolhido:** PostgreSQL.

**Justificativa:**

O contexto financeiro trabalha com informações sensíveis, como pagamentos, faturas, saldos e movimentações financeiras.

Essas operações precisam garantir consistência e integridade dos dados. Por isso, o PostgreSQL é adequado, pois oferece transações ACID, relacionamentos entre tabelas, restrições de integridade e operações confiáveis.

Uma inconsistência financeira pode gerar cobranças incorretas ou divergências nos registros.

**Entidades principais:**

- Cliente: representa o responsável pelas operações financeiras.
- Fatura: registra valores cobrados e suas respectivas datas.
- Transação: representa entradas e saídas financeiras.
- Conta: armazena o saldo disponível do cliente.

### 2.2 Contexto de Estoque

**Banco escolhido:** MongoDB.

**Justificativa:**

O estoque pode armazenar produtos de categorias muito diferentes, cada um com características específicas.

Por exemplo, um celular possui informações como memória RAM, armazenamento, bateria e resolução da tela. Já uma camiseta pode possuir tamanho, cor e material.

No MongoDB, essas informações podem ser armazenadas em documentos com estruturas diferentes, sem exigir que todos os produtos possuam os mesmos atributos.

Isso proporciona flexibilidade de esquema e facilita a inclusão de novas categorias de produtos.

**Entidades principais:**

- Produto: representa os itens comercializados.
- Categoria: identifica o tipo de produto.
- Movimentação: registra entradas e saídas do estoque.
- Fornecedor: representa quem fornece os produtos.

### 2.3 Contexto de Vendas

**Banco escolhido:** Redis.

**Justificativa:**

O contexto de vendas precisa responder rapidamente às operações dos usuários, principalmente durante a navegação e utilização do carrinho de compras.

O Redis trabalha com armazenamento em memória e estruturas de chave-valor, permitindo operações com baixa latência.

Além disso, oferece suporte a TTL (Time To Live), que permite definir um tempo de expiração para os dados.

Isso é útil para armazenar sessões temporárias e carrinhos abandonados, evitando manter informações desnecessárias indefinidamente.

**Entidades principais:**

- Carrinho: representa os produtos selecionados pelo cliente.
- Sessão: mantém o estado temporário da navegação.
- ItemCarrinho: representa cada produto adicionado.
- Venda: representa uma compra finalizada.

---

## 3. Parte 2 – Modelagem e Scripts

### 3.1 Financeiro – PostgreSQL

Foi criada a tabela `faturas`, contendo informações sobre o cliente, valor, data de emissão e situação da fatura.

O script realiza:
- Criação da tabela.
- Inserção de dois registros.
- Consulta utilizando `SUM()` para calcular o total faturado.

Arquivo: `financeiro/schema.sql`.

### 3.2 Estoque – MongoDB

Foi criada a coleção `produtos`, contendo documentos com estruturas diferentes.

O exemplo utiliza:
- Um celular com especificações técnicas.
- Uma camiseta com características de vestuário.

Essa modelagem demonstra a flexibilidade do banco de documentos.

Arquivo: `estoque/produtos.js`.

### 3.3 Vendas – Redis

Foi utilizada uma estrutura Hash para representar o carrinho de compras de um cliente.

O script permite:
- Criar um carrinho.
- Armazenar produtos e quantidades.
- Recuperar os itens armazenados.
- Definir um TTL para expiração automática da sessão.

Arquivo: `vendas/carrinho.redis`.

---

## 4. Parte 3 – Integração Assíncrona

Em um cenário real, os três contextos poderiam se comunicar por meio de uma arquitetura orientada a eventos.

Quando um cliente finaliza uma compra, o contexto de Vendas publica um evento chamado `VendaFinalizada`.

Esse evento pode ser encaminhado por um sistema de mensageria, como RabbitMQ ou Apache Kafka.

O fluxo seria:

1. O cliente finaliza a compra no contexto de Vendas.
2. O sistema registra a solicitação de compra e publica o evento `VendaFinalizada`.
3. O contexto de Estoque recebe o evento e atualiza as quantidades dos produtos no MongoDB.
4. O contexto Financeiro recebe o mesmo evento e registra a fatura correspondente no PostgreSQL.
5. Os contextos processam suas respectivas responsabilidades de maneira independente.

Essa abordagem reduz o acoplamento entre os contextos, permitindo que cada um tenha seu próprio banco de dados e suas próprias regras de negócio.

**Observação:** Em uma implementação real, seria importante utilizar mecanismos como confirmação de processamento, retentativas, idempotência e padrão Outbox para evitar perda ou duplicação de eventos.

---

## 5. Parte 4 – Reflexão: Polyglot Persistence

Polyglot Persistence, ou Persistência Poliglota, é uma abordagem arquitetural na qual um sistema utiliza diferentes tipos de bancos de dados de acordo com as necessidades de cada contexto.

Grandes sistemas, como ERPs e e-commerces, não utilizam necessariamente um único banco de dados para tudo porque diferentes informações possuem características e necessidades distintas.

Por exemplo:

- O Financeiro precisa de consistência e integridade nas operações, tornando um banco relacional como PostgreSQL adequado.
- O Estoque precisa de flexibilidade para armazenar produtos com diferentes características, tornando o MongoDB uma boa alternativa.
- As Vendas precisam de respostas rápidas para operações temporárias, como sessões e carrinhos de compras, tornando o Redis uma opção interessante.

Utilizar um único banco para todas essas operações poderia gerar limitações de desempenho, flexibilidade e modelagem.

Portanto, a Persistência Poliglota permite escolher a tecnologia mais adequada para cada problema, contribuindo para uma arquitetura mais eficiente, escalável e organizada.

---

## 6. Considerações sobre o Teorema CAP

O Teorema CAP aborda três propriedades de sistemas distribuídos:

- **Consistency (Consistência):** todos os nós apresentam dados consistentes após uma operação.
- **Availability (Disponibilidade):** o sistema continua respondendo às solicitações.
- **Partition Tolerance (Tolerância a Partições):** o sistema continua operando mesmo quando existe falha de comunicação entre nós.

Em um sistema distribuído, diante de uma partição de rede, é necessário escolher entre priorizar consistência ou disponibilidade.

No contexto Financeiro, a consistência é fundamental, pois não é aceitável registrar operações financeiras incorretas.

Já no contexto de Vendas, pode existir maior tolerância a informações temporariamente desatualizadas, como um carrinho de compras.

É importante destacar que o CAP não significa que um banco de dados isolado seja simplesmente CP ou AP em qualquer situação. A escolha depende da arquitetura distribuída e do comportamento do sistema diante de falhas de comunicação.

---

## 7. Conclusão

O projeto demonstra como diferentes tecnologias de armazenamento podem trabalhar em conjunto dentro de um mesmo sistema.

A separação entre Vendas, Estoque e Financeiro permite que cada contexto utilize uma tecnologia adequada às suas necessidades.

Essa abordagem aproxima o projeto de uma arquitetura baseada em Domain-Driven Design (DDD), na qual os contextos delimitados possuem responsabilidades e modelos próprios.

A Persistência Poliglota demonstra que a escolha de um banco de dados não deve acontecer apenas por preferência tecnológica, mas principalmente pelas características do problema que precisa ser resolvido.