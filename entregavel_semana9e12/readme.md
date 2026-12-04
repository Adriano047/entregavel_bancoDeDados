## Parte 4 — Reflexão

### Por que um banco de dados de grafos (como Neo4j) é mais eficiente para resolver o problema de "amigos de amigos" do que um banco de dados relacional tradicional (SQL) com JOINs?

Porque, em um banco relacional, seria necessário utilizar múltiplas operações de JOIN para percorrer os relacionamentos entre usuários, o que pode aumentar a complexidade e o custo das consultas conforme a quantidade de conexões cresce. Já o Neo4j representa os relacionamentos diretamente no banco de dados, permitindo percorrer essas conexões de maneira nativa e eficiente, sendo especialmente adequado para consultas com múltiplos níveis de relacionamento, como encontrar amigos de amigos.

### Por que usar um cache em memória (como Redis) para o carrinho de compras em vez de salvar diretamente no banco principal?

Porque o carrinho de compras contém dados temporários, que podem ser frequentemente modificados ou até abandonados pelo usuário. Armazenar essas informações no Redis permite realizar operações de leitura e escrita rapidamente, além de definir um tempo de expiração (TTL) para remover automaticamente carrinhos abandonados. Dessa forma, reduzimos a carga de operações no banco principal e preservamos seus recursos para informações e operações mais importantes, como dados de usuários, produtos e pedidos.