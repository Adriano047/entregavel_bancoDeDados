
-- =========================================
-- CONTEXTO FINANCEIRO - POSTGRESQL
-- =========================================

CREATE TABLE IF NOT EXISTS faturas (
    id SERIAL PRIMARY KEY,
    cliente VARCHAR(100) NOT NULL,
    valor DECIMAL(12,2) NOT NULL CHECK (valor >= 0),
    data_emissao DATE NOT NULL,
    situacao VARCHAR(20) NOT NULL
);

-- Inserindo dois registros

INSERT INTO faturas (cliente, valor, data_emissao, situacao)
VALUES
    ('Carlos Silva', 1500.00, CURRENT_DATE, 'PAGO'),
    ('Maria Souza', 2300.00, CURRENT_DATE, 'PENDENTE');

-- Consultando as faturas

SELECT * FROM faturas;

-- Calculando o total faturado

SELECT SUM(valor) AS total_faturado
FROM faturas;