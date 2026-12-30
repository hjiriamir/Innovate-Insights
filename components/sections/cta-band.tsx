'use client'

import { ArrowRight } from 'lucide-react'
import { useI18n, tr } from '../../app/i18n'
import { T } from './shared'

export function CtaBand() {
  const { lang } = useI18n()
  return (
    <section className="section-pad pt-0">
      <div className="section-wrap">
        <div className="cta-band">
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{tr(lang, T.ctaBand.title)}</h2>
              <p className="mt-2 text-white/80">{tr(lang, T.ctaBand.body)}</p>
            </div>
            <a href="#contact" className="button-orange shrink-0">
              {tr(lang, T.ctaBand.action)} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}