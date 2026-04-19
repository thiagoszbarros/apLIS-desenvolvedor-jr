USE sistema_saude;

-- Popular a tabela medicos
INSERT INTO medicos (nome, crm, uf_crm) VALUES
('Dr. João Silva', '123456', 'SP'),
('Dra. Maria Oliveira', '234567', 'RJ'),
('Dr. Carlos Souza', '345678', 'MG'),
('Dra. Ana Costa', '456789', 'BA'),
('Dr. Pedro Santos', '567890', 'RS');

-- Popular a tabela pacientes
INSERT INTO pacientes (nome, data_nascimento, carteirinha, cpf) VALUES
('Lucas Pereira', '1990-05-14', 'CAR123456', '12345678901'),
('Fernanda Lima', '1985-08-22', 'CAR234567', '23456789012'),
('Rafael Gomes', '2000-01-30', 'CAR345678', '34567890123'),
('Juliana Alves', '1995-12-10', 'CAR456789', '45678901234'),
('Bruno Martins', '1988-03-18', 'CAR567890', '56789012345');