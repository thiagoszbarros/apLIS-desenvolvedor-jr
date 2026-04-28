CREATE DATABASE IF NOT EXISTS clinica DEFAULT CHARACTER SET utf8 COLLATE utf8_general_ci;
USE clinica;

CREATE TABLE IF NOT EXISTS medicos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    CRM VARCHAR(20) NOT NULL,
    UFCRM VARCHAR(2) NOT NULL
);

CREATE TABLE IF NOT EXISTS pacientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    dataNascimento DATE NOT NULL,
    carteirinha VARCHAR(50) NOT NULL,
    cpf VARCHAR(14) NOT NULL
);

-- Seed defaults - 30 Médicos
INSERT INTO medicos (nome, CRM, UFCRM) VALUES
('Ana Souza', '753159', 'SP'),
('Carlos Mendes', '852456', 'MG'),
('Fernanda Lima', '369258', 'RJ'),
('Ricardo Silva', '147852', 'BA'),
('Letícia Costa', '123987', 'PR'),
('Marcos Paulo', '456321', 'CE'),
('Beatriz Rocha', '789654', 'PE'),
('Eduardo Santos', '159753', 'RS'),
('Juliana Neves', '357951', 'SC'),
('André Luiz', '951357', 'GO'),
('Paula Martins', '258963', 'DF'),
('Renato Alves', '456789', 'AM'),
('Camila Barros', '987654', 'PA'),
('Thiago Ribeiro', '321654', 'MA'),
('Mariana Castro', '654321', 'ES'),
('Bruno Oliveira', '111222', 'MT'),
('Luiza Morais', '333444', 'MS'),
('Pedro Henrique', '555666', 'AL'),
('Amanda Freitas', '777888', 'PB'),
('Rafael Farias', '999000', 'RN'),
('Daniela Cunha', '102030', 'SE'),
('Gabriel Pires', '405060', 'PI'),
('Carolina Melo', '708090', 'RO'),
('Vinícius Dias', '123123', 'AC'),
('Fabiana Gomes', '456456', 'AP'),
('Lucas Machado', '789789', 'RR'),
('Tatiana Nogueira', '234234', 'TO'),
('Diego Batista', '567567', 'SP'),
('Natália Vieira', '890890', 'RJ'),
('Felipe Cardoso', '101010', 'MG');

-- Seed defaults - 30 Pacientes
INSERT INTO pacientes (nome, dataNascimento, carteirinha, cpf) VALUES
('Ana Clara', '2001-02-14', '1001', '11111111111'),
('Bruno Mendes', '1985-05-22', '1002', '22222222222'),
('Carla Dias', '1990-11-30', '1003', '33333333333'),
('Daniel Castro', '1978-08-05', '1004', '44444444444'),
('Eduarda Melo', '2005-09-16', '1005', '55555555555'),
('Flávio Nunes', '1965-12-01', '1006', '66666666666'),
('Gabriela Farias', '1993-03-25', '1007', '77777777777'),
('Henrique Barros', '1982-07-19', '1008', '88888888888'),
('Isabela Rocha', '2010-01-10', '1009', '99999999999'),
('João Pedro', '1998-04-12', '1010', '10101010101'),
('Karina Silva', '1980-06-28', '1011', '12121212121'),
('Leonardo Alves', '1975-10-14', '1012', '13131313131'),
('Maíra Costa', '2008-05-08', '1013', '14141414141'),
('Nícolas Lima', '1995-11-20', '1014', '15151515151'),
('Olívia Martins', '1988-02-03', '1015', '16161616161'),
('Paulo Henrique', '1970-09-17', '1016', '17171717171'),
('Quintino Reis', '2003-12-31', '1017', '18181818181'),
('Raquel Souza', '1992-06-05', '1018', '19191919191'),
('Samuel Gomes', '1984-01-22', '1019', '20202020202'),
('Thiago Moraes', '1997-08-30', '1020', '21212121212'),
('Úrsula Pires', '1989-10-18', '1021', '23232323232'),
('Vitor Hugo', '2006-04-25', '1022', '24242424242'),
('Wagner Cunha', '1979-07-09', '1023', '25252525252'),
('Xuxa Meneghel', '1963-03-27', '1024', '26262626262'),
('Yara Neves', '1999-12-14', '1025', '27272727272'),
('Zeca Pagodinho', '1959-02-04', '1026', '28282828282'),
('Artur Lira', '1991-09-08', '1027', '29292929292'),
('Bárbara Evans', '1987-11-25', '1028', '30303030303'),
('Caio Castro', '1994-01-15', '1029', '31313131313'),
('Denise Fraga', '1981-05-30', '1030', '32323232323');
