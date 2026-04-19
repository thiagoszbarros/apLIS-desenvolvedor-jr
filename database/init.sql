-- Criação do banco de dados:
CREATE DATABASE IF NOT EXISTS clinica_aplis CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE clinica_aplis;

-- Tabela médica que será consumida pelo php:
CREATE TABLE medicos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    CRM VARCHAR(20) NOT NULL,
    UFCRM CHAR(2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de pacientes que será consumida pelo node:
CREATE TABLE pacientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    dataNascimento DATE NOT NULL,
    carteirinha VARCHAR(50) NOT NULL,
    cpf VARCHAR(14) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);