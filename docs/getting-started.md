# 🚀 Primeiros Passos

Guia completo para configurar e executar o projeto.

## 📋 Pré-requisitos

| Ferramenta | Versão Mínima |
|------------|---------------|
| Node.js | 18.x |
| PHP | 8.0+ |
| Docker | 20.x+ |
| Docker Compose | 2.x+ |
| Composer | 2.x+ |
| npm | 9.x+ |

## 🗄️ 1. Banco de Dados

O MySQL é provisionado via Docker Compose:

```bash
docker-compose up -d
```

Isso irá:
- Iniciar um container MySQL 8.0 na porta `3306`
- Criar o banco `desafio_db`
- Executar `database/init.sql` criando as tabelas `medicos` e `pacientes`

**Variáveis padrão do banco:**
| Variável | Valor |
|----------|-------|
| Host | 127.0.0.1 |
| Porta | 3306 |
| Usuário | root |
| Senha | root |
| Database | desafio_db |

Para alterar, edite `docker-compose.yml` e os arquivos `.env` em cada backend.

## 🐘 2. Backend PHP

```bash
cd backendphp
composer install
php -S localhost:8080 -t public
```

- Servidor PHP built-in na porta **8080**
- Arquivo de entrada: `public/index.php`
- Carrega variáveis do `.env` automaticamente

**Verificar se está rodando:**
```bash
curl http://localhost:8080/api/v1/medicos
# Deve retornar: []
```

## 🟢 3. Backend Node.js

```bash
cd backendjs
npm install
npm start
```

- Servidor Express na porta **3001**
- Para desenvolvimento com auto-reload: `npm run dev`

**Verificar se está rodando:**
```bash
curl http://localhost:3001/api/v1/pacientes
# Deve retornar: []
```

## ⚛️ 4. Frontend React

```bash
cd app
npm install
npm run dev
```

- Vite dev server na porta **5173**
- Abre automaticamente o navegador (em algumas configurações)
- Hot Module Replacement (HMR) habilitado

Acesse **http://localhost:5173**

## ✅ Verificação Completa

1. Abra http://localhost:5173
2. Navegue entre "Médicos" e "Pacientes" na sidebar
3. Tente criar um médico (CRM numérico, UF com 2 letras)
4. Tente criar um paciente (CPF com 11 dígitos)
5. Verifique se os toasts de sucesso/erro aparecem
6. Troque o idioma pelo botão na sidebar

## 🔧 Troubleshooting

### Erro: `Access denied for user 'root'`
- Verifique se o container MySQL está rodando: `docker ps`
- Confirme a senha no `docker-compose.yml` e nos `.env`

### Erro: `vendor/autoload.php not found`
- Execute `composer install` dentro de `backendphp/`

### Erro: `Cannot find module`
- Execute `npm install` dentro de `backendjs/` e `app/`

### Portas em uso
- **3306** — MySQL
- **8080** — PHP API
- **3001** — Node API
- **5173** — Frontend

Se alguma estiver ocupada, altere a porta nos respectivos arquivos.
