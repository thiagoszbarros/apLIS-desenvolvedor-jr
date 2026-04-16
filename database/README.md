# Banco de dados

Um único banco MySQL 8.0 (`aplis`) compartilhado entre os dois backends.

| Tabela      | Dono              | Colunas                                                                      |
| ----------- | ----------------- | ---------------------------------------------------------------------------- |
| `medicos`   | backend PHP       | `id`, `nome`, `crm`, `uf_crm`, timestamps                                    |
| `pacientes` | backend Node      | `id`, `nome`, `data_nascimento`, `carteirinha`, `cpf`, timestamps            |

## Convenções

- Colunas em `snake_case` no banco; a camada de aplicação converte para `camelCase` na resposta JSON (ex.: `uf_crm` → `UFCRM`, `data_nascimento` → `dataNascimento`).
- Restrições de unicidade refletem regras reais:
  - `medicos`: um CRM só pode existir uma vez por UF.
  - `pacientes`: CPF e carteirinha são únicos.
- Timestamps `created_at` / `updated_at` são mantidos pelo MySQL (não pela aplicação).

## Seeds

`init.sql` popula duas linhas em cada tabela, idênticas aos exemplos do enunciado do desafio. Recriar o schema é feito com `make seed` (derruba e recria o volume do MySQL).

## Como o arquivo é aplicado

O `docker-compose.yml` monta `database/init.sql` em `/docker-entrypoint-initdb.d/01-init.sql` dentro do container MySQL. A imagem oficial roda todos os `.sql`/`.sh` desse diretório **apenas no primeiro boot** (quando o volume está vazio). Após isso, edições no `init.sql` só surtem efeito com `make seed` ou `docker compose down -v`.
