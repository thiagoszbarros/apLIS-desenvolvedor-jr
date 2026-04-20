# Backend PHP - Gerenciamento de Médicos

Este é o backend em PHP para gerenciamento de médicos da clínica.

## Instalação

1. Certifique-se de que você tem PHP instalado (versão 7.4 ou superior).

2. Instale o Composer (gerenciador de dependências do PHP):
   ```
   composer install
   ```

3. Configure o arquivo `.env` com as credenciais do banco de dados MySQL.

4. Certifique-se de que o banco de dados `clinica` existe e possui a tabela `medicos` com as colunas:
   - id (INT, AUTO_INCREMENT, PRIMARY KEY)
   - nome (VARCHAR)
   - CRM (VARCHAR)
   - UFCRM (CHAR(2))
   - created_at (TIMESTAMP)
   - updated_at (TIMESTAMP)

## Execução

Para desenvolvimento:
```
php -S localhost:3000 -t public
```

O servidor será executado na porta 3000.

## API Endpoints

### GET /api/v1/medicos
Retorna todos os médicos.

### GET /api/v1/medicos/:id
Retorna um médico específico.

### POST /api/v1/medicos
Cria um novo médico. Corpo da requisição:
```json
{
  "nome": "Ricardo Ribeiro",
  "CRM": "123456",
  "UFCRM": "CE"
}
```

### PUT /api/v1/medicos/:id
Atualiza um médico existente.

### DELETE /api/v1/medicos/:id
Deleta um médico.

## Internacionalização

O projeto suporta múltiplos idiomas. As mensagens são definidas em `locales/pt.json` e `locales/en.json`.

Para alterar o idioma, defina o `Accept-Language` nas requisições.
