# Fase 4 — Frontend React (SPA) — Design

Data: 2026-04-16
Escopo: implementação da SPA em `app/` cobrindo CRUD completo de médicos (API PHP) e pacientes (API Node), com i18n PT/EN sincronizado entre UI e APIs.

## Objetivo

Entregar uma SPA em React 19 + Vite 8 (JavaScript puro) que consome `/api/v1/medicos` (backend PHP) e `/api/v1/pacientes` (backend Node), com:

- CRUD completo no frontend (list, create, edit, delete) para ambas as entidades.
- Layout com sidebar persistente e toggle de idioma PT/EN que afeta a UI e as mensagens das APIs.
- Forms validados client-side (Zod) e resilientes a erros de validação/conflito do servidor.
- Testes unitários/componente com Vitest + RTL + happy-dom.

## Decisões de escopo

- **CRUD completo no frontend** (não só listar + cadastrar). Adiciona rotas `/:id/editar` e ação de excluir por linha. Supera o mínimo da spec literal (`/medicos`, `/medicos/novo`, etc.) para demonstrar o CRUD exigido pelo edital de ponta a ponta.
- **Estilização com CSS puro**, sem Tailwind, sem shadcn/ui, sem Radix, sem styled-components. Um único arquivo `src/index.css` concentra reset, variáveis de cor, tipografia e classes globais do design system (`.btn`, `.btn-primary`, `.form-field`, `.data-table`, `.dialog-backdrop`, etc.). Componentes usam `className` referenciando essas classes. Decisão contradiz a stack travada do PROMPT_MASTER (que previa Tailwind v4 + shadcn/ui) — a escolha foi revertida a pedido do candidato após início da implementação, priorizando legibilidade júnior e menor superfície de dependências.
- **Estrutura híbrida** em `src/`: `pages/` como subpasta; demais arquivos (`api.js`, `services.js`, `i18n.js`, `schemas.js`, `utils.js`, `error-boundary.jsx`, `language-toggle.jsx`, `app.jsx`, `index.css`) consolidados na raiz. Reduz contagem de arquivos sem sacrificar legibilidade.
- **Erro de validação do servidor**: toast global (mensagem do envelope) + `setError` por campo via react-hook-form, mapeando `error.details[]`.
- Sem hooks customizados, sem `lib/`, sem `hooks/`. Tudo é função top-level nos módulos consolidados.
- Mantidos `@types/react` e `@types/react-dom` já presentes no `package.json` (não removidos).

## Arquitetura de arquivos

```
app/
├── jsconfig.json                 # alias "@/*" → "./src/*"
├── vite.config.js                # plugin react, alias @, bloco test
├── index.html                    # lang="pt-br"
├── src/
│   ├── main.jsx                  # Router + QueryClient + I18n + ErrorBoundary + Toaster
│   ├── app.jsx                   # Layout com sidebar + <Outlet/>
│   ├── api.js                    # Axios apiPhp e apiNode + interceptor Accept-Language
│   ├── services.js               # list/get/create/update/delete para ambas entidades
│   ├── i18n.js                   # init do react-i18next (pt-BR default, en)
│   ├── schemas.js                # Zod: medicoSchema, pacienteSchema
│   ├── utils.js                  # formatCpf, validateCrm
│   ├── error-boundary.jsx        # ErrorBoundary de classe
│   ├── language-toggle.jsx       # PT | EN no header da sidebar
│   ├── index.css                 # reset + classes globais do design system
│   ├── pages/
│   │   ├── medicos-list.jsx
│   │   ├── medico-form.jsx       # reusado para create e edit (prop mode)
│   │   ├── pacientes-list.jsx
│   │   └── paciente-form.jsx
│   └── locales/
│       ├── pt-BR.json
│       └── en.json
└── tests/
    ├── setup.js
    ├── utils.test.js
    ├── language-toggle.test.jsx
    └── medico-form.test.jsx
```

## Rotas

| Rota                       | Componente              | Descrição |
|---------------------------|-------------------------|-----------|
| `/`                       | redirect → `/medicos`   | |
| `/medicos`                | `MedicosList`           | Table + botão "Novo" + Editar/Excluir por linha |
| `/medicos/novo`           | `MedicoForm` (create)   | |
| `/medicos/:id/editar`     | `MedicoForm` (edit)     | Pré-populado via `useQuery` em `getMedico(id)` |
| `/pacientes`              | `PacientesList`         | |
| `/pacientes/novo`         | `PacienteForm` (create) | |
| `/pacientes/:id/editar`   | `PacienteForm` (edit)   | |

## Fluxos

### Criação
1. Usuário preenche form; Zod valida no submit.
2. Mutation dispara POST.
3. Sucesso: `toast.success(message)` + `navigate('/medicos')` + `queryClient.invalidateQueries(['medicos'])`.
4. Erro 400: `toast.error(error.message)` + iterar `error.details[]` chamando `setError(field, { type: 'server', message })`.
5. Erro 409 (conflito CRM+UF / CPF duplicado / carteirinha duplicada): `toast.error` + `setError` no campo correspondente.
6. Outros erros: tratados pelo `onError` global do `MutationCache`.

### Edição
1. Rota abre com `useQuery(['medicos', id], () => getMedico(id))`.
2. Form pré-populado via `defaultValues` no `useForm`.
3. Submit → PUT → mesma lógica de erros da criação.
4. Sucesso: toast + navigate + invalidate da lista e do `['medicos', id]`.

### Exclusão
1. Botão "Excluir" na linha abre um dialog próprio (`role="alertdialog"`, backdrop + conteúdo centrado) com confirmação.
2. Confirmar dispara DELETE.
3. Sucesso: toast + invalidate da lista.
4. Erro: toast global via handler do `MutationCache`.

## Comunicação com as APIs

### Axios (`src/api.js`)

- `apiPhp`: `baseURL = import.meta.env.VITE_PHP_API_URL + '/api/v1'`.
- `apiNode`: `baseURL = import.meta.env.VITE_NODE_API_URL + '/api/v1'`.
- Interceptor de request em cada injeta `Accept-Language: i18n.language`.
- Interceptor de response: em caso de erro, extrai `error.response.data.error` e normaliza como `{ code, message, fieldErrors: details?.map(...) ?? [] }` anexado ao `Error` relançado.

### Services (`src/services.js`)

Funções finas, sem abstrações:

```js
listMedicos()
getMedico(id)
createMedico(data)
updateMedico(id, data)
deleteMedico(id)
listPacientes()
getPaciente(id)
createPaciente(data)
updatePaciente(id, data)
deletePaciente(id)
```

### TanStack Query

- `QueryClient` com `QueryCache` e `MutationCache` configurados com `onError` global que chama `toast.error(err.message)`.
- Mutations locais sobrescrevem `onError` quando precisam mapear erros por campo (usam `err.fieldErrors`).
- Stale time default, sem refetch on focus (para reduzir ruído).

### Forms (react-hook-form + Zod)

- `resolver: zodResolver(schema)`.
- Schemas em `src/schemas.js` espelhando os backends:
  - `medicoSchema`: `nome` (min 1, max 120), `crm` (regex `^\d{4,20}$`), `ufCrm` (regex `^[A-Z]{2}$`). O regex de CRM é permissivo (4–20 dígitos) porque é o mesmo que o backend PHP aplica.
  - `pacienteSchema`: `nome` (min 1, max 120), `dataNascimento` (regex `^\d{4}-\d{2}-\d{2}$`, optional/nullable), `carteirinha` (min 1, max 30), `cpf` (regex `^\d{11}$`).
- Mensagens de erro do Zod vêm do i18n (`t('validation.nome.required')` etc.) via `errorMap`.

### Contrato de payload das APIs

Os dois backends divergem na convenção de nomes:

- **`/api/v1/medicos` (PHP)**: envia e devolve `{ id, nome, CRM, UFCRM }` (chaves em maiúsculo). Aceita também `crm`/`ufCrm`/`uf_crm` na entrada, mas **as respostas e os `error.details[].field` usam `CRM` e `UFCRM`**.
- **`/api/v1/pacientes` (Node)**: envia e devolve `{ id, nome, dataNascimento, carteirinha, cpf }` (camelCase). `error.details[].field` também em camelCase (`nome`, `cpf`, `carteirinha`, `dataNascimento`).

Para isolar o frontend dessa inconsistência, o form e os schemas usam sempre `crm`/`ufCrm` (camelCase). A tradução acontece na camada de serviço:

- **No request**: `createMedico`/`updateMedico` convertem `{ crm, ufCrm }` → `{ CRM, UFCRM }` antes de enviar.
- **No response**: o mesmo service reverte `{ CRM, UFCRM }` → `{ crm, ufCrm }` antes de devolver para o caller.
- **No erro**: o interceptor de response traduz `error.details[].field` de `CRM` → `crm` e `UFCRM` → `ufCrm`, para que `setError(field, ...)` do react-hook-form acerte o input correto.

Pacientes não precisam de tradução — o mapeamento é 1:1.

## i18n

### Fluxo geral

1. `src/i18n.js` inicializa `react-i18next` com `pt-BR` como default e `en` como alternativa. `LanguageDetector` lê `navigator.language` na primeira visita.
2. `LanguageToggle` chama `i18n.changeLanguage(lang)`.
3. O interceptor de request em `api.js` lê `i18n.language` a cada request e injeta `Accept-Language`. Assim, qualquer mudança de idioma reflete nas próximas chamadas sem efeito imperativo adicional.

### Conteúdo dos locales

Chaves mínimas por locale:
- `nav.medicos`, `nav.pacientes`
- `medicos.title`, `medicos.new`, `medicos.edit`, `medicos.delete`, `medicos.deleteConfirm`
- `pacientes.*` (idem)
- `fields.nome`, `fields.crm`, `fields.ufCrm`, `fields.cpf`, `fields.carteirinha`, `fields.dataNascimento`
- `actions.save`, `actions.cancel`, `actions.confirm`
- `validation.required`, `validation.maxLength`, `validation.format`
- `errors.unexpected`, `errors.loadFailed`, `errors.reload`
- `loading`

## Layout e acessibilidade

- Layout em grid `240px 1fr` com `<aside>` de sidebar fixa e `<main>` rolável.
- Sidebar header contém título + `LanguageToggle` (botões `aria-pressed`).
- Sidebar body com `<nav>` de `NavLink`s para `/medicos` e `/pacientes`. Estado ativo via CSS (`.nav-link.active`).
- Lista: `<table class="data-table">` com `aria-label`, thead traduzido, tbody com linhas e botões "Editar" (link) e "Excluir" (button).
- Form: `<label htmlFor>` em todos os campos. Mensagens de erro com `role="alert"`.
- Sem `<div onClick>` em ações principais — sempre `<button>`.
- ErrorBoundary no root: fallback com mensagem i18n + botão "Recarregar".
- Dialogs: `role="alertdialog"` + `aria-modal="true"` + `aria-labelledby` apontando para o título interno; fecha clicando fora ou em "Cancelar".

## Design system em CSS

O arquivo `src/index.css` concentra:

- Reset leve (`box-sizing`, margens, altura 100% no `html/body/#root`).
- Tipografia (`font-family` system-ui, tamanho base).
- Paleta em custom properties (`--color-bg`, `--color-surface`, `--color-text`, `--color-muted`, `--color-primary`, `--color-primary-text`, `--color-danger`, `--color-border`).
- Classes utilitárias do design system: `.app-layout`, `.sidebar`, `.sidebar-header`, `.sidebar-nav`, `.main-content`, `.nav-link` (com `.active`), `.lang-toggle`, `.lang-toggle-btn` (com `aria-pressed="true"`), `.page-header`, `.page-title`, `.btn`/`.btn-primary`/`.btn-secondary`/`.btn-danger`/`.btn-link`/`.btn-link-danger`, `.form`/`.form-field`/`.form-label`/`.form-input`/`.form-error`/`.form-actions`/`.uppercase-input`, `.data-table` (com caption visualmente oculta e coluna `.actions` alinhada à direita), `.dialog-backdrop`/`.dialog`/`.dialog-title`/`.dialog-message`/`.dialog-actions`, `.empty-state`, `.error-banner`.

Não há CSS-in-JS, CSS modules nem Tailwind. Qualquer estilização pontual feita inline usa `style={{}}` com moderação — prioridade é declarar a classe em `index.css`.

## Testes

### Setup

- `tests/setup.js`: `import '@testing-library/jest-dom'`.
- `vite.config.js` ganha:
  ```js
  test: { environment: 'happy-dom', globals: true, setupFiles: './tests/setup.js' }
  ```

### Casos obrigatórios

1. **`utils.test.js`**
   - `formatCpf('12345678909')` → `'123.456.789-09'`.
   - `formatCpf('123')` → `'123'` (entrada com menos de 11 dígitos é devolvida sem máscara).
   - `formatCpf('')` → `''`.
   - `validateCrm({ crm: '12345', ufCrm: 'CE' })` → `true`.
   - `validateCrm({ crm: 'abc', ufCrm: 'CE' })` → `false`.
   - `validateCrm({ crm: '12345', ufCrm: 'C' })` → `false`.

2. **`language-toggle.test.jsx`**
   - Renderiza `<LanguageToggle>` dentro de `I18nextProvider`.
   - Seleção inicial: PT (botão correspondente com `aria-pressed="true"`).
   - `userEvent.click` no botão de EN.
   - Espera texto traduzido mudar.

3. **`medico-form.test.jsx`**
   - Mock `createMedico` com `vi.fn().mockResolvedValue({ id: 1, nome: 'X', crm: '12345', ufCrm: 'CE' })`.
   - Renderiza o form dentro de `QueryClientProvider + I18nextProvider + MemoryRouter`.
   - `userEvent.type(getByLabelText('Nome'), 'Abner')`.
   - `userEvent.type(getByLabelText('CRM'), '12345')`.
   - `userEvent.type(getByLabelText('UF'), 'CE')`.
   - `userEvent.click(getByRole('button', { name: /salvar/i }))`.
   - `expect(createMedico).toHaveBeenCalledWith({ nome: 'Abner', crm: '12345', ufCrm: 'CE' })`. O mock é do `createMedico` exportado pelo `services.js` — a tradução para `CRM`/`UFCRM` acontece dentro do service, não é testada aqui.
   - Toast de sucesso visível: `await findByText(/criado com sucesso/i)`.

### Regras de seletores

- Apenas `getByRole` / `getByLabelText` / `getByText`.
- Proibido seletor por classe CSS.
- `data-testid` só em último caso documentado (não previsto aqui).

## Dependências

### Adicionar a `dependencies`

- `react-router-dom` ^6
- `@tanstack/react-query` ^5
- `axios` ^1
- `react-hook-form` ^7
- `@hookform/resolvers` ^3
- `zod` ^3
- `react-i18next` ^14
- `i18next` ^23
- `i18next-browser-languagedetector` ^7
- `sonner` ^1

### Adicionar a `devDependencies`

- `vitest`
- `@testing-library/react`
- `@testing-library/user-event`
- `@testing-library/jest-dom`
- `happy-dom`

### Mantido (não remover)

- `@types/react`, `@types/react-dom` — já presentes no `package.json`; não serão removidos como parte da Fase 4.

### Fora do escopo

- Tailwind CSS, shadcn/ui, Radix (via CLI shadcn), class-variance-authority, clsx, tailwind-merge, lucide-react. Nenhum desses entra no projeto.

## Docker e devcontainer

- **Dockerfile do `app/`**: sem mudanças. Multi-stage dev, usuário `node`, porta 5173, `npm run dev --host 0.0.0.0`.
- **`docker-compose.yml`**: sem mudanças. `VITE_PHP_API_URL` e `VITE_NODE_API_URL` já passados como environment.
- **`.env.example`**: já contém as variáveis. Nenhuma alteração necessária.

## Definition of Done

- `make up` sobe o stack; `http://localhost:5173` responde com a SPA carregada.
- Sidebar navega entre `/medicos` e `/pacientes`.
- Criação, edição e exclusão funcionam contra ambas as APIs com toasts de sucesso/erro.
- Toggle PT/EN muda toda a UI e faz APIs responderem no idioma selecionado.
- Erro 400 do backend destaca os campos corretos no form e mostra toast global.
- `npm run test` (via `make test-unit`) verde nos 3 casos obrigatórios.
- `npm run lint` limpo.
- `npm run build` produz bundle sem erros.

## Fora do escopo

- Paginação, ordenação, filtros na Table.
- Busca por nome/CPF.
- Upload de arquivo.
- Autenticação, autorização.
- Testes E2E (Fase 5).
- Polimento do README (Fase 6).
