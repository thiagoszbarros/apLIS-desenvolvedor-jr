const path = require('path');
const fs = require('fs');

const DEFAULT_LOCALE = 'pt-BR';
const SUPPORTED_LOCALES = ['pt-BR', 'en'];

const locales = {};

SUPPORTED_LOCALES.forEach((locale) => {
    const filePath = path.join(__dirname, '../locales', `${locale}.json`);
    locales[locale] = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
});

function translate(locale, key) {
    const messages = locales[locale] || locales[DEFAULT_LOCALE];
    return messages[key] || key;
}

function resolveLocale(acceptLanguageHeader) {
    if (!acceptLanguageHeader) return DEFAULT_LOCALE;

    const requested = acceptLanguageHeader.split(',').map((part) => part.split(';')[0].trim());

    for (const lang of requested) {
        if (SUPPORTED_LOCALES.includes(lang)) return lang;

        const base = SUPPORTED_LOCALES.find((supported) => supported.startsWith(lang));
        if (base) return base;
    }

    return DEFAULT_LOCALE;
}

module.exports = { translate, resolveLocale, SUPPORTED_LOCALES, DEFAULT_LOCALE };
