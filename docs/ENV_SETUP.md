# Como Configurar Variáveis de Ambiente

## PHP Backend (backendphp/)

### Opção 1: Usar arquivo .env com phpdotenv (Recomendado)

1. Instale a dependência:
```bash
cd backendphp
composer require vlucas/phpdotenv
```

2. Crie arquivo `.env` na raiz do `backendphp/`:
```bash
cp .env.example .env
```

3. Edite `.env` e preencha com suas credenciais:
```
DB_HOST=seu_host
DB_PORT=3306
DB_NAME=seu_banco
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
```

4. Carregue as variáveis em `public/index.php`:
```php
<?php
require_once __DIR__ . '/../vendor/autoload.php';

$dotenv = Dotenv\Dotenv::createImmutable(__DIR__ . '/..');
$dotenv->load();

// resto do código...
```

### Opção 2: Usar variáveis de ambiente do sistema

Defina as variáveis diretamente no servidor:
```bash
export DB_HOST=localhost
export DB_PORT=3306
export DB_NAME=aplis
export DB_USER=root
export DB_PASSWORD=sua_senha
```

---

## Node.js Backend (backendjs/)

### Opção 1: Usar arquivo .env com dotenv (Recomendado)

1. Instale a dependência:
```bash
cd backendjs
npm install dotenv
```

2. Crie arquivo `.env` na raiz do `backendjs/`:
```bash
cp .env.example .env
```

3. Edite `.env` e preencha com suas credenciais

4. Carregue no `src/api.js`:
```javascript
require('dotenv').config();

// resto do código...
const config = require('./db_config');
```

### Opção 2: Usar variáveis de ambiente do sistema

```bash
export DB_HOST=localhost
export DB_PORT=3306
export DB_NAME=aplis
export DB_USER=root
export DB_PASSWORD=sua_senha
```

---

## Importante ⚠️

- `.env` contém credenciais sensíveis e **NUNCA deve ser commitado**
- `.env.example` serve como referência e deve estar no repositório
- Cada desenvolvedor/servidor terá seu próprio `.env`
- **Não há valores padrão** - todas as variáveis devem ser definidas

## Verificar se está funcionando

```bash
# No app, faça uma requisição
curl http://localhost:5173/api/medicos

# Verificar logs se houver erro
php -S localhost:3000 -t public
```

---

**Próximo Passo:** Fazer commit com a mensagem abaixo

```bash
git add .
git commit -m "security: remover valores padrão e garantir zero credenciais hardcoded"
git push
```
