# Frontend apLIS - React SPA

Interface moderna e responsiva para o gerenciamento de médicos e pacientes, integrando múltiplos backends.

## ✨ Diferenciais de UI/UX
- **Design de Alto Nível**: Dark Mode com efeito Glassmorphism.
- **Micro-interações**: Animações suaves com Framer Motion.
- **Multi-linguagem**: Troca dinâmica entre PT-BR e EN com persistência.
- **Responsividade**: Sidebar retrátil para otimização de espaço.

## ⚙️ Como Executar

1. Navegue até esta pasta:
   ```bash
   cd app
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento (Vite):
   ```bash
   npm run dev
   ```
   *A aplicação abrirá no navegador em [http://localhost:5173](http://localhost:5173).*

## 🔌 Integração
A aplicação consome:
- API PHP (Médicos) em `http://localhost:8000/api/v1`
- API Node.js (Pacientes) em `http://localhost:3000/api/v1`
