import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { LANGUAGES, TRANSLATIONS } from './translations.js'

const LanguageContext = createContext(null)

function getByPath(obj, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj)
}

// Looks up `path` (e.g. 'header.about') in the active language's dictionary,
// falling back to English, then to the raw path itself so a missing key is
// visible during development instead of silently breaking the layout.
// `vars` lets callers fill in placeholders like '{count}' in a string.
function translate(lang, path, vars) {
  let value = getByPath(TRANSLATIONS[lang], path)
  if (value === undefined) value = getByPath(TRANSLATIONS.EN, path)
  if (value === undefined) return path
  if (typeof value === 'string' && vars) {
    return Object.keys(vars).reduce((str, key) => str.replaceAll(`{${key}}`, vars[key]), value)
  }
  return value
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('EN')

  const meta = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0]
  const dir = meta.dir

  // Reflect the chosen language/direction on the real <html> element so
  // native browser behaviour (scrollbars, form controls, text direction)
  // follows along too, not just our own CSS.
  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase()
    document.documentElement.dir = dir
  }, [lang, dir])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      dir,
      languages: LANGUAGES,
      t: (path, vars) => translate(lang, path, vars),
    }),
    [lang, dir],
  )

  return (
    <LanguageContext.Provider value={value}>
      <div dir={dir}>{children}</div>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
