import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import en from './en'
import km from './km'

const dictionaries = { en, km }
const LanguageContext = createContext(null)
const readKey = (object, path) => path.split('.').reduce((value, key) => value?.[key], object)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('moviehub-language') || 'km')
  useEffect(() => { document.documentElement.lang = language; document.documentElement.dataset.language = language; localStorage.setItem('moviehub-language', language) }, [language])
  const value = useMemo(() => ({ language, setLanguage, t: (key) => readKey(dictionaries[language], key) || readKey(en, key) || key }), [language])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() { const value = useContext(LanguageContext); if (!value) throw new Error('useLanguage must be used within LanguageProvider'); return value }
