import axios from 'axios';
import i18n from '../i18n'; // Importamos o tradutor para saber o idioma atual

export const apiMedicos = axios.create({
    baseURL: 'http://localhost:8000/api/v1',
});

export const apiPacientes = axios.create({
    baseURL: 'http://localhost:3001/api/v1',
});

// Essa função adiciona o cabeçalho "Accept-Language" antes de enviar para o backend
const setLanguageHeader = (config) => {
    config.headers['Accept-Language'] = i18n.language; // Ex: manda "pt" ou "en"
    return config;
};

// Avisamos o Axios para usar essa regra nas duas APIs
apiMedicos.interceptors.request.use(setLanguageHeader);
apiPacientes.interceptors.request.use(setLanguageHeader);