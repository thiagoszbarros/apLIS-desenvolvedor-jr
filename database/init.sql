-- Schema do teste técnico apLIS.
-- Carregado automaticamente pelo container MySQL no primeiro boot
-- (montado em /docker-entrypoint-initdb.d/).
-- `medicos` é consumido pelo backend PHP; `pacientes` pelo backend Node.

-- Importante: garantir que o parser interprete este arquivo como utf8mb4.
-- Sem isso, o MySQL trata os bytes como latin1 e os caracteres acentuados
-- ficam "duplo-codificados" nas colunas.
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS aplis
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE aplis;

CREATE TABLE IF NOT EXISTS medicos (
    id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nome       VARCHAR(120) NOT NULL,
    crm        VARCHAR(20)  NOT NULL,
    uf_crm     CHAR(2)      NOT NULL,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_medicos_crm_uf (crm, uf_crm)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS pacientes (
    id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nome            VARCHAR(120) NOT NULL,
    data_nascimento DATE         NULL,
    carteirinha     VARCHAR(30)  NOT NULL,
    cpf             CHAR(11)     NOT NULL,
    created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_pacientes_cpf (cpf),
    UNIQUE KEY uk_pacientes_carteirinha (carteirinha)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seeds mínimos (refletem os exemplos do README.md do desafio).
INSERT INTO medicos (nome, crm, uf_crm) VALUES
    ('João da Silva',      '123456', 'CE'),
    ('Francisco Pereira',  '876543', 'CE');

INSERT INTO pacientes (nome, data_nascimento, carteirinha, cpf) VALUES
    ('João da Silva',     '2026-01-01', '123456', '12345678909'),
    ('Francisco Pereira', NULL,         '876543', '12345678901');
