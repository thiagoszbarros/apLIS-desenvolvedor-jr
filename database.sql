-- Criação do banco de dados
CREATE DATABASE IF NOT EXISTS aplis_challenge;
USE aplis_challenge;

-- Tabela de Médicos (Backend PHP)
CREATE TABLE IF NOT EXISTS medicos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    CRM VARCHAR(20) NOT NULL,
    UFCRM VARCHAR(2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Pacientes (Backend Node.js)
CREATE TABLE IF NOT EXISTS pacientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    dataNascimento DATE,
    carteirinha VARCHAR(50),
    cpf VARCHAR(11) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserção de dados iniciais para teste (opcional)
INSERT INTO medicos (nome, CRM, UFCRM) VALUES ('João da Silva', '123456', 'CE');
INSERT INTO medicos (nome, CRM, UFCRM) VALUES ('Francisco Pereira', '876543', 'CE');

INSERT INTO pacientes (nome, dataNascimento, carteirinha, cpf) 
VALUES ('João da Silva', '2026-01-01', '123456', '12345678909');
INSERT INTO pacientes (nome, dataNascimento, carteirinha, cpf) 
VALUES ('Francisco Pereira', '1990-05-15', '876543', '12345678901');
