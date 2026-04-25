import ptBR from './pt-BR';
import enUS from './en-US';

const messages = {
    'pt-BR': ptBR,
    'en-US': enUS
};

let currentLang = 'pt-BR';

export function setLanguage(lang) {
    if (messages[lang]) {
        currentLang = lang;
    }
}

export function translate(path) {
    const keys = path.split('.');
    let value = messages[currentLang];

    for (const key of keys) {
        if (!value) return path; 
        value = value[key];
    }

    return value || path;
}