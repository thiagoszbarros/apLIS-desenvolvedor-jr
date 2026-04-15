# Backend Node.js - Gestão de Pacientes

Este módulo é responsável por gerenciar o cadastro e listagem de pacientes utilizando Node.js e Express.

## 🛠️ Tecnologias e Padrões
- **Node.js + Express**
- **MySQL2**: Driver de alta performance com suporte a Promises.
- **REST API**: Endpoints seguindo as melhores práticas.
- **I18n**: Tradução automática de mensagens de resposta.

## ⚙️ Como Executar

1. Certifique-se de que o banco de dados MySQL está ativo.
2. Navegue até esta pasta:
   ```bash
   cd backendjs
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor em modo de desenvolvimento:
   ```bash
   npm run dev
   ```
   *O servidor rodará por padrão na porta 3000.*

## 📡 Endpoints
- `GET /api/v1/pacientes`: Listagem paginada (params: `page`, `limit`, `sort`, `order`).
- `POST /api/v1/pacientes`: Cadastro de paciente (validação de CPF duplicado inclusa).
- `PUT /api/v1/pacientes/:id`: Atualização de dados.
- `DELETE /api/v1/pacientes/:id`: Exclusão definitiva.
