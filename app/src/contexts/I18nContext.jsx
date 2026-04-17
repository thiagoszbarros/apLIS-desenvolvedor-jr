import { createContext, useContext, useState } from 'react'
import { setApiLocale } from '../api'
import { DEFAULT_LOCALE, resolveLocale, SUPPORTED_LOCALES, translate } from '../config/i18n'

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [locale, setLocale] = useState(() => {
    const initial = resolveLocale(navigator.languages ?? navigator.language ?? DEFAULT_LOCALE)
    setApiLocale(initial)
    return initial
  })

  function changeLocale(l) {
    setApiLocale(l)
    setLocale(l)
  }

  function t(key) {
    return translate(locale, key)
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale: changeLocale, t, SUPPORTED_LOCALES }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n deve ser usado dentro de I18nProvider')
  return ctx
}
