# Backend Node.js - Gerenciamento de Pacientes

Este é o backend em Node.js para gerenciamento de pacientes da clínica.

## Instalação

1. Instale as dependências:
   ```
   npm install
   ```

2. Configure o arquivo `.env` com as credenciais do banco de dados MySQL.

3. Certifique-se de que o banco de dados `clinica` existe e possui a tabela `pacientes` com as colunas:
   - id (INT, AUTO_INCREMENT, PRIMARY KEY)
   - nome (VARCHAR)
   - dataNascimento (DATE)
   - carteirinha (VARCHAR)
   - cpf (VARCHAR)

## Execução

Para desenvolvimento:
```
npm run dev
```

Para produção:
```
npm start
```

O servidor será executado na porta 3001 (ou a definida em `.env`).

## API Endpoints

### GET /api/v1/pacientes
Retorna todos os pacientes.

### GET /api/v1/pacientes/:id
Retorna um paciente específico.

### POST /api/v1/pacientes
Cria um novo paciente. Corpo da requisição:
```json
{
  "nome": "Ricardo Ribeiro",
  "dataNascimento": "2000-01-025",
  "carteirinha": "123456",
  "cpf": "12345678909"
}
```

### PUT /api/v1/pacientes/:id
Atualiza um paciente existente.

### DELETE /api/v1/pacientes/:id
Deleta um paciente.

## Internacionalização

O projeto suporta múltiplos idiomas. As mensagens são definidas em `locales/pt.json` e `locales/en.json`.

Para alterar o idioma, modifique o `defaultLocale` em `server.js` ou passe o cabeçalho `Accept-Language` nas requisições.