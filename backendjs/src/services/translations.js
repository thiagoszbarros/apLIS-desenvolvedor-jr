const bundles = {
  'pt-BR': require('./locales/pt-BR.json'),
  en: require('./locales/en.json'),
};

function translator(language) {
  const lang = language?.toLowerCase().startsWith('en') ? 'en' : 'pt-BR';
  return (key) => bundles[lang][key] ?? bundles['pt-BR'][key] ?? key;
}

module.exports = translator;
