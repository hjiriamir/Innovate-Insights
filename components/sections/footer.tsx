'use client'

import Link from 'next/link'
import { BrandLogo } from '@/components/brand-logo'
import { useI18n, tr } from '../../app/i18n'
import { T } from './shared'

export function Footer() {
  const { lang } = useI18n()
  return (
    <footer className="site-footer">
      <div className="section-wrap">
        <div className="grid gap-10 border-b border-white/10 py-14 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <a href="#accueil" className="flex items-center gap-3 text-white">
              <BrandLogo className="brand-logo-footer h-12 w-auto" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{tr(lang, T.footer.about)}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="footer-badge">Hospitality</span>
              <span className="footer-badge">Cruise lines</span>
              <span className="footer-badge">Leadership</span>
            </div>
          </div>
          <div>
            <h3 className="footer-heading">{tr(lang, T.footer.contact)}</h3>
            <a className="footer-link" href="tel:+21654716442">Hatem · +216 54 716 442</a>
            <a className="footer-link" href="tel:+97450528231">Mohamed · +974 50 528 231</a>
            <a className="footer-link" href="mailto:innovateinsightsreach@gmail.com">innovateinsightsreach@gmail.com</a>
          </div>
          <div>
            <h3 className="footer-heading">{tr(lang, T.footer.explore)}</h3>
            <a className="footer-link" href="#formations">{tr(lang, T.footer.trainings)}</a>
            <a className="footer-link" href="#croisiere">{tr(lang, T.footer.cruise)}</a>
            <Link className="footer-link" href="/confidentialite">{tr(lang, T.footer.privacy)}</Link>
          </div>
        </div>
        <div className="flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Innovate Insights Consulting. {tr(lang, T.footer.rights)}</span>
          <span className="tracking-[.18em] text-white/40">REACH NEW HEIGHTS</span>
        </div>
      </div>
    </footer>
  )
}