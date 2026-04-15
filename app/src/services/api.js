import axios from 'axios';

// Instância para o Backend PHP (Médicos)
const apiPHP = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
});

// Instância para o Backend Node.js (Pacientes)
const apiNode = axios.create({
  baseURL: 'http://localhost:3000/api/v1',
});

// Adiciona o idioma atual em todas as requisições
const addI18nHeader = (instance) => {
  instance.interceptors.request.use((config) => {
    const lang = localStorage.getItem('app_lang') || 'pt';
    config.headers['Accept-Language'] = lang;
    return config;
  });
};

addI18nHeader(apiPHP);
addI18nHeader(apiNode);

export { apiPHP, apiNode };
