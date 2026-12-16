'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type Lang = 'fr' | 'en'

type I18nValue = {
  lang: Lang
  setLang: (l: Lang) => void
  toggle: () => void
}

const I18nContext = createContext<I18nValue | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('fr')

  // Restaure la langue choisie
  useEffect(() => {
    const stored = window.localStorage.getItem('iic-lang')
    if (stored === 'fr' || stored === 'en') setLang(stored)
  }, [])

  useEffect(() => {
    window.localStorage.setItem('iic-lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang, toggle: () => setLang((l) => (l === 'fr' ? 'en' : 'fr')) }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}

/** Utilitaire : `t({ fr, en })` */
export function tr(lang: Lang, value: { fr: string; en: string }) {
  return value[lang]
}