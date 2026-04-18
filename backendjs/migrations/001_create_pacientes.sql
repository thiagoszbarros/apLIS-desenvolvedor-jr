CREATE TABLE IF NOT EXISTS pacientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  dataNascimento VARCHAR(25) NOT NULL,
  carteirinha VARCHAR(50) NOT NULL,
  cpf VARCHAR(14) NOT NULL,
  UNIQUE KEY UQ_Carteirinha (carteirinha),
  UNIQUE KEY UQ_CPF (cpf)
);