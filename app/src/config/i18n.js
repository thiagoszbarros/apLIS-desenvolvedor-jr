import ptBR from '../locales/pt-BR.json'
import en from '../locales/en.json'

export const DEFAULT_LOCALE = 'pt-BR'
export const SUPPORTED_LOCALES = ['pt-BR', 'en']

const locales = { 'pt-BR': ptBR, en }

export function translate(locale, key) {
  const messages = locales[locale] ?? locales[DEFAULT_LOCALE]
  return messages[key] ?? key
}

export function resolveLocale(navigatorLanguage) {
  if (!navigatorLanguage) return DEFAULT_LOCALE

  const requested = Array.isArray(navigatorLanguage)
    ? navigatorLanguage
    : [navigatorLanguage]

  for (const lang of requested) {
    if (SUPPORTED_LOCALES.includes(lang)) return lang

    const match = SUPPORTED_LOCALES.find((supported) => supported.startsWith(lang))
    if (match) return match
  }

  return DEFAULT_LOCALE
}
