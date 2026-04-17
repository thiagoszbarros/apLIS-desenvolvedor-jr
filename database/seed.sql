SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE medicos;
TRUNCATE TABLE pacientes;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO medicos (nome, crm, uf_crm) VALUES
    ('João da Silva',      '123456', 'CE'),
    ('Francisco Pereira',  '876543', 'CE');

INSERT INTO pacientes (nome, data_nascimento, carteirinha, cpf) VALUES
    ('João da Silva',     '2026-01-01', '123456', '12345678909'),
    ('Francisco Pereira', NULL,         '876543', '12345678901');
