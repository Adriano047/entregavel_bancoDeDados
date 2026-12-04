
-- =========================================
-- BONUS - TRANSACAO FINANCEIRA
-- =========================================

CREATE TABLE IF NOT EXISTS contas (
    id SERIAL PRIMARY KEY,
    cliente VARCHAR(100) NOT NULL,
    saldo DECIMAL(12,2) NOT NULL CHECK (saldo >= 0)
);

INSERT INTO contas (cliente, saldo)
VALUES
    ('Carlos Silva', 1000.00),
    ('Maria Souza', 500.00);

-- Transferência de R$ 300,00
BEGIN;

-- Bloqueia a conta de origem durante a operação
SELECT id, saldo
FROM contas
WHERE id = 1
FOR UPDATE;

-- Realiza o débito somente se houver saldo
UPDATE contas
SET saldo = saldo - 300.00
WHERE id = 1
AND saldo >= 300.00;

-- Verifica se o débito aconteceu
-- Se não houver saldo suficiente, não transfere.
-- A aplicação deve executar ROLLBACK nesse caso.

-- Crédito na conta de destino
UPDATE contas
SET saldo = saldo + 300.00
WHERE id = 2
AND EXISTS (
    SELECT 1
    FROM contas
    WHERE id = 1
    AND saldo >= 0
);

COMMIT;

-- Consultar os saldos
SELECT * FROM contas;
