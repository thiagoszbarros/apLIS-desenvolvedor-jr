import axios from 'axios';

export const apiPhp = axios.create({
    baseURL: 'http://localhost:8000/api/v1'
});

export const apiNode = axios.create({
    baseURL: 'http://localhost:3000/api/v1'
});

const injetarIdioma = (config) => {
    config.headers['Accept-Language'] = localStorage.getItem('i18nextLng') || 'pt';
    return config;
};

apiNode.interceptors.request.use(injetarIdioma);
apiPhp.interceptors.request.use(injetarIdioma);