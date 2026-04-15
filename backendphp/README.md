# Backend PHP - Gestão de Médicos

Este módulo é responsável por gerenciar o cadastro e listagem de médicos, seguindo os requisitos do desafio apLIS.

## 🛠️ Tecnologias e Padrões
- **PHP 8.2+** 
- **PDO**: Para conexão segura com o banco de dados.
- **Repository Pattern**: Camada de persistência isolada da lógica de controle.
- **i18n**: Suporte a multi-idioma via header `Accept-Language`.

## ⚙️ Como Executar

1. Certifique-se de que o **XAMPP** (ou servidor MySQL) está rodando.
2. Certifique-se de que o banco `aplis_challenge` foi criado (veja o `database.sql` na raiz do projeto).
3. Navegue até esta pasta:
   ```bash
   cd backendphp
   ```
4. Inicie o servidor embutido do PHP:
   ```bash
   php -S localhost:8000 -t src
   ```

## 📡 Endpoints
- `GET /api/v1/medicos`: Listagem paginada (suporta params `page`, `limit`, `sort`, `order`).
- `POST /api/v1/medicos`: Cadastro de novo médico.
- `PUT /api/v1/medicos/{id}`: Atualização de médico.
- `DELETE /api/v1/medicos/{id}`: Exclusão de médico.
