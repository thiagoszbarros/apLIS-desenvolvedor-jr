import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  pt: {
    translation: {
      "inicio": "🏠 Início",
      "medicos": "🩺 Médicos",
      "pacientes": "🩼 Pacientes",
      "titulo_home": "Bem-vindo ao Teste Prático - ApLIS",
      "desc_home": "Este painel foi desenvolvido com foco em entregar um código limpo, escalável e com excelente experiência de usuário (UX). O objetivo foi além de cumprir os requisitos: busquei demonstrar domínio real dos fundamentos web, segurança e integração de sistemas.",
      "arq_titulo": "Decisões Arquiteturais e Boas Práticas",
      "decisao_php": "Backend PHP (Médicos): Optei por PHP puro (sem frameworks como Laravel) para provar o domínio da linguagem raiz. Implementei uma arquitetura MVC rigorosa, criei um roteador do zero que lida com CORS nativamente e utilizei PDO com Prepared Statements para garantir 100% de segurança contra ataques de SQL Injection.",
      "decisao_node": "Backend Node.js (Pacientes): Para contrastar com o PHP, utilizei Express.js, mostrando versatilidade no ecossistema JavaScript. A API foi totalmente modularizada (Routes e Controllers) focando em performance de I/O assíncrono (async/await) utilizando a biblioteca MySQL2.",
      "decisao_react": "Frontend React (SPA): Desenvolvi uma verdadeira Single Page Application. Utilizei o React Router DOM para navegação instantânea e Modais sobrepostos para as operações de CRUD, evitando recarregamentos e perda de contexto. Implementei máscaras visuais usando Expressões Regulares (Regex) para o CPF, mas garantindo que o banco de dados receba e armazene apenas o dado puro (números), facilitando buscas e integrações futuras.",
      "decisao_i18n": "Desafio Extra (Multi-idioma 360º): A internacionalização não é apenas visual. Configurei o 'react-i18next' no front e criei interceptors no Axios que enviam o cabeçalho 'Accept-Language'. Com isso, as APIs (PHP e Node) detectam a preferência do usuário e já retornam os payloads de erro ou sucesso traduzidos direto da origem.",
      "add_novo": "+ Adicionar Novo",
      "nome": "Nome",
      "acoes": "Ações",
      "editar": "Editar",
      "excluir": "Excluir",
      "cancelar": "Cancelar",
      "salvar": "Salvar",
      "nome_completo": "Nome Completo",
      "uf_estado": "UF (Estado)",
      "carregando": "Carregando dados...",
      "erro_salvar": "Erro ao salvar os dados.",
      "erro_remover": "Erro ao remover.",
      "confirmar_exclusao": "Tem certeza que deseja excluir?",
      "gestao_medicos": "Gestão de Médicos",
      "nenhum_medico": "Nenhum médico encontrado",
      "editar_medico": "Editar Médico",
      "novo_medico": "Novo Médico",
      "erro_carregar_medicos": "Erro ao carregar médicos.",
      "gestao_pacientes": "Gestão de Pacientes",
      "nenhum_paciente": "Nenhum paciente encontrado",
      "editar_paciente": "Editar Paciente",
      "novo_paciente": "Novo Paciente",
      "erro_carregar_pacientes": "Erro ao carregar pacientes.",
      "nascimento": "Nascimento",
      "carteirinha": "Carteirinha",
      "data_nascimento": "Data de Nascimento",
      "numero_carteirinha": "Número da Carteirinha"
    }
  },
  en: {
    translation: {
      "inicio": "🏠 Home",
      "medicos": "🩺 Doctors",
      "pacientes": "🩼 Patients",
      "titulo_home": "Welcome to the Practical Test - ApLIS",
      "desc_home": "This dashboard was developed with a focus on delivering clean, scalable code and an excellent user experience (UX). The goal went beyond meeting the requirements: I sought to demonstrate a real mastery of web fundamentals, security, and system integration.",
      "arq_titulo": "Architectural Decisions and Best Practices",
      "decisao_php": "PHP Backend (Doctors): I chose pure PHP (without frameworks like Laravel) to prove mastery of the core language. I implemented a strict MVC architecture, built a router from scratch that handles CORS natively, and used PDO with Prepared Statements to ensure 100% security against SQL Injection attacks.",
      "decisao_node": "Node.js Backend (Patients): To contrast with PHP, I used Express.js, showing versatility in the JavaScript ecosystem. The API was fully modularized (Routes and Controllers) focusing on asynchronous I/O performance (async/await) using the MySQL2 library.",
      "decisao_react": "React Frontend (SPA): I developed a true Single Page Application. I used React Router DOM for instant navigation and overlapping Modals for CRUD operations, avoiding reloads and loss of context. I implemented visual masks using Regular Expressions (Regex) for the CPF, while ensuring the database receives and stores only the pure data (numbers), facilitating future searches and integrations.",
      "decisao_i18n": "Extra Challenge (360º Multi-language): Internationalization is not just visual. I configured 'react-i18next' on the frontend and created Axios interceptors that send the 'Accept-Language' header. As a result, the APIs (PHP and Node) detect the user's preference and return the translated error or success payloads directly from the source.",
      "add_novo": "+ Add New",
      "nome": "Name",
      "acoes": "Actions",
      "editar": "Edit",
      "excluir": "Delete",
      "cancelar": "Cancel",
      "salvar": "Save",
      "nome_completo": "Full Name",
      "uf_estado": "State (UF)",
      "carregando": "Loading data...",
      "erro_salvar": "Error saving data.",
      "erro_remover": "Error removing.",
      "confirmar_exclusao": "Are you sure you want to delete?",
      "gestao_medicos": "Doctors Management",
      "nenhum_medico": "No doctors found",
      "editar_medico": "Edit Doctor",
      "novo_medico": "New Doctor",
      "erro_carregar_medicos": "Error loading doctors.",
      "gestao_pacientes": "Patients Management",
      "nenhum_paciente": "No patients found",
      "editar_paciente": "Edit Patient",
      "novo_paciente": "New Patient",
      "erro_carregar_pacientes": "Error loading patients.",
      "nascimento": "Birth Date",
      "carteirinha": "ID Card",
      "data_nascimento": "Date of Birth",
      "numero_carteirinha": "ID Card Number"
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem('i18nextLng') || "pt", 
  fallbackLng: "pt",
  interpolation: { escapeValue: false }
});

export default i18n;