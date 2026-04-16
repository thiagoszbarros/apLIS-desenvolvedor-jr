const translations = { pt: require('../i18n/pt.json'), en: require('../i18n/en.json') };
module.exports = {
  detect: (req, res, next) => {
    req.lang = req.headers['accept-language']?.startsWith('pt') ? 'pt' : 'en';
    next();
  },
  t: (lang, key) => translations[lang]?.[key] || key
};
