SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS aplis
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

CREATE DATABASE IF NOT EXISTS aplis_test
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

GRANT ALL PRIVILEGES ON aplis_test.* TO 'aplis'@'%';
FLUSH PRIVILEGES;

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

INSERT INTO medicos (nome, crm, uf_crm) VALUES
    ('João da Silva',      '123456', 'CE'),
    ('Francisco Pereira',  '876543', 'CE');

INSERT INTO pacientes (nome, data_nascimento, carteirinha, cpf) VALUES
    ('João da Silva',     '2026-01-01', '123456', '12345678909'),
    ('Francisco Pereira', NULL,         '876543', '12345678901');

USE aplis_test;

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

INSERT INTO medicos (nome, crm, uf_crm) VALUES
    ('João da Silva',      '123456', 'CE'),
    ('Francisco Pereira',  '876543', 'CE');

INSERT INTO pacientes (nome, data_nascimento, carteirinha, cpf) VALUES
    ('João da Silva',     '2026-01-01', '123456', '12345678909'),
    ('Francisco Pereira', NULL,         '876543', '12345678901');
