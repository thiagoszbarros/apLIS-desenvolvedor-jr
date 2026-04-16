import { useTranslation } from 'react-i18next'

const LANGS = [
  { code: 'pt-BR', key: 'language.pt' },
  { code: 'en', key: 'language.en' },
]

export default function LanguageToggle() {
  const { i18n, t } = useTranslation()
  const current = i18n.language?.startsWith('en') ? 'en' : 'pt-BR'

  return (
    <div role="group" aria-label={t('language.toggle')} className="lang-toggle">
      {LANGS.map((lang) => (
        <button
          key={lang.code}
          type="button"
          aria-pressed={current === lang.code}
          onClick={() => i18n.changeLanguage(lang.code)}
          className="lang-toggle-btn"
        >
          {t(lang.key)}
        </button>
      ))}
    </div>
  )
}
