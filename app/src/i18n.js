/**
 * @fileoverview Configuração global do sistema de internacionalização (i18n) do frontend.
 *
 * Utiliza a biblioteca react-i18next integrada ao i18next para fornecer
 * suporte multi-idioma à aplicação. Os idiomas suportados atualmente são:
 *   - Português (pt) — idioma padrão / fallback
 *   - Inglês (en)
 *
 * O idioma ativo é detectado automaticamente pelo LanguageDetector a partir de:
 *   1. Parâmetro de query string (?lng=en)
 *   2. Cookie salvo pelo próprio i18next
 *   3. Configuração do browser (navigator.language)
 *   4. Tag <html lang="..."> do documento
 *
 * O hook `useTranslation()` disponibilizado pelo react-i18next permite que
 * qualquer componente acesse as traduções via a função `t('chave')`.
 * O idioma também é acessível via `i18n.language` para lógica condicional
 * (ex: locale do DatePicker em Pacientes.jsx).
 *
 * Para adicionar um novo idioma:
 *   1. Crie o arquivo em `src/locales/{codigo}/translation.json`
 *   2. Importe-o aqui e adicione ao objeto `resources`
 *
 * @module i18n
 */
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Plugin que detecta automaticamente o idioma preferido do usuário
import LanguageDetector from 'i18next-browser-languagedetector';

// Dicionários de tradução — um arquivo JSON por idioma
import ptTranslation from './locales/pt/translation.json';
import enTranslation from './locales/en/translation.json';

/**
 * Objeto de recursos de tradução indexado por código de idioma (BCP 47).
 * Cada entrada mapeia um código de idioma para seu namespace de tradução.
 *
 * @type {Object.<string, {translation: Object}>}
 */
const resources = {
  pt: {
    translation: ptTranslation,  // Português: src/locales/pt/translation.json
  },
  en: {
    translation: enTranslation,  // Inglês: src/locales/en/translation.json
  },
};

/**
 * Inicializa o i18next com os plugins e configurações necessárias.
 *
 * Plugins registrados (em ordem de execução):
 *   1. LanguageDetector — detecta o idioma preferido do usuário
 *   2. initReactI18next — integra o i18next com o contexto do React
 */
i18n
  .use(LanguageDetector)    // Detecta o idioma automaticamente
  .use(initReactI18next)    // Vincula ao React via contexto
  .init({
    resources,              // Dicionários de tradução

    // Idioma usado quando a tradução para o idioma detectado não for encontrada
    fallbackLng: 'pt',

    interpolation: {
      // React já escapa strings por padrão — desabilitar escape duplo evita &amp; etc.
      escapeValue: false,
    },
  });

export default i18n;
