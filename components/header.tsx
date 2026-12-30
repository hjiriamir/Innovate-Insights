'use client'

import { useEffect, useState } from 'react'
import {
  ArrowUpRight, Menu, Sun, X,
} from 'lucide-react'
import { BrandLogo, BrandMark } from '@/components/brand-logo'
import { useI18n, tr } from '../app/i18n'

/* ------------------------------------------------------------------ */
/*  Copy bilingue — header                                             */
/* ------------------------------------------------------------------ */

export const THeader = {
  nav: {
    trainings: { fr: 'Formations', en: 'Training' },
    method: { fr: 'Méthode', en: 'Method' },
    cruise: { fr: 'Croisière', en: 'Cruise careers' },
    team: { fr: 'Équipe', en: 'Team' },
    contact: { fr: 'Contact', en: 'Contact' },
  },
  cta: {
    talk: { fr: 'Échangeons', en: 'Let’s talk' },
  },
} as const

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { lang, toggle } = useI18n()

  const links: [string, string][] = [
    [tr(lang, THeader.nav.trainings), '#formations'],
    [tr(lang, THeader.nav.method), '#methode'],
    [tr(lang, THeader.nav.cruise), '#croisiere'],
    [tr(lang, THeader.nav.team), '#equipe'],
    [tr(lang, THeader.nav.contact), '#contact'],
  ]

  /* Ferme le menu mobile si on passe en desktop */
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const handler = () => { if (mq.matches) setOpen(false) }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  /* Verrouille le scroll quand le menu mobile est ouvert */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  /* Ajoute une ombre / fond plus opaque au scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleTheme = () => {
    const root = document.documentElement
    const dark =
      root.classList.contains('dark') ||
      (!root.classList.contains('light') &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)
    root.classList.toggle('dark', !dark)
    root.classList.toggle('light', dark)
  }

  return (
    <header
      className={`header-sticky sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-border bg-background/95 shadow-[0_8px_30px_rgb(10_42_102_/_8%)] backdrop-blur-xl'
          : 'border-border/60 bg-background/80 backdrop-blur-md'
      }`}
    >
      <div className="section-wrap flex h-[72px] items-center justify-between gap-3 sm:h-[80px] lg:h-[88px]">
        <a href="#accueil" className="brand-lockup" aria-label="Innovate Insights Consulting — Home">
          <BrandMark className="brand-logo sm:hidden" />
          <BrandLogo className="brand-logo hidden sm:block" />
        </a>

        <nav
          aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'}
          className="nav-pill"
        >
          {links.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            className="header-icon header-lang"
            aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
            title={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>

          <button
            type="button"
            className="header-icon hidden sm:grid"
            aria-label={
              lang === 'fr'
                ? 'Basculer entre thème clair et sombre'
                : 'Toggle light and dark theme'
            }
            onClick={toggleTheme}
          >
            <Sun aria-hidden="true" className="size-4" />
          </button>

          <a href="#contact" className="header-cta hidden md:inline-flex">
            {tr(lang, THeader.cta.talk)}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>

          <button
            type="button"
            className="header-icon header-hamburger"
            aria-label={
              open
                ? lang === 'fr' ? 'Fermer le menu' : 'Close menu'
                : lang === 'fr' ? 'Ouvrir le menu' : 'Open menu'
            }
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label={lang === 'fr' ? 'Navigation mobile' : 'Mobile navigation'}
          className="border-t border-border bg-background header-mobile-nav"
        >
          <div className="section-wrap flex max-h-[calc(100dvh-72px)] flex-col gap-1 overflow-y-auto py-4">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-[15px] font-semibold text-foreground/85 transition-colors hover:bg-muted hover:text-foreground"
              >
                {label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="button-primary flex-1"
              >
                {tr(lang, THeader.cta.talk)}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <button
                type="button"
                className="header-icon sm:hidden"
                aria-label={
                  lang === 'fr'
                    ? 'Basculer entre thème clair et sombre'
                    : 'Toggle light and dark theme'
                }
                onClick={toggleTheme}
              >
                <Sun aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}