'use client'

import {
  ArrowDown, ArrowRight, Check, Compass, GraduationCap, Plane,
} from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { useI18n, tr } from '../../app/i18n'
import { T } from './shared'

const heroIcons = [Compass, GraduationCap, Plane]

export function Hero() {
  const { lang } = useI18n()
  return (
    <section id="accueil" className="hero-band">
      <div className="hero-video" aria-hidden="true">
        <video autoPlay muted loop playsInline preload="metadata" poster="/hero-bg-light.jpg">
          <source src="/hero-bg-light.mp4" type="video/mp4" />
        </video>
        <noscript><img src="/hero-bg-light.jpg" alt="" /></noscript>
      </div>

      <div className="section-wrap hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="hero-kicker-dot" />
            {tr(lang, T.hero.kicker)}
          </div>
          <h1 className="hero-title text-balance">
            {lang === 'fr' ? (
              <>Des formations <span>sur mesure</span> pour faire progresser vos équipes</>
            ) : (
              <><span>Tailor-made</span> training to move your teams forward</>
            )}
          </h1>
          <p className="hero-subtitle">{tr(lang, T.hero.subtitle)}</p>
          <div className="hero-actions">
            <a className="hero-btn-primary" href="#contact">
              {tr(lang, T.cta.consult)} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a className="hero-btn-ghost" href="#croisiere">
              {tr(lang, T.cta.candidate)} <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
          <ul className="hero-proof">
            {tr(lang, T.hero.proof).map((item) => (
              <li key={item}><Check className="size-4" aria-hidden="true" />{item}</li>
            ))}
          </ul>
        </div>

        <div className="hidden justify-self-end lg:block">
          <div className="hero-card" aria-hidden="true">
            <div className="hero-card-inner">
              <BrandLogo className="hero-card-logo" />
              <p className="hero-card-title">{tr(lang, T.hero.cardTitle)}</p>
              <p className="hero-card-baseline">REACH NEW HEIGHTS</p>
              <ul className="hero-card-list">
                {tr(lang, T.hero.cardList).map((item, i) => {
                  const Icon = heroIcons[i]
                  return (
                    <li key={item}><Icon className="size-4" aria-hidden="true" />{item}</li>
                  )
                })}
              </ul>
            </div>
            <div className="hero-card-bar" />
          </div>
        </div>
      </div>
    </section>
  )
}