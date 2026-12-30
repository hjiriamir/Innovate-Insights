'use client'

import {
  Award, BadgeCheck, Building2, CheckCircle2, HeartHandshake,
} from 'lucide-react'
import { useI18n, tr } from '../../app/i18n'
import { SectionHeading, T } from './shared'

export function WhySection() {
  const { lang } = useI18n()

  const pillars = {
    fr: [
      { icon: Award, title: 'Diagnostic précis', desc: 'Comprendre vos enjeux avant de proposer.' },
      { icon: BadgeCheck, title: 'Programmes actionnables', desc: 'Des contenus mesurables, orientés résultats.' },
      { icon: HeartHandshake, title: 'Accompagnement humain', desc: 'Une présence de proximité à chaque étape.' },
      { icon: Building2, title: 'Partenaires de confiance', desc: 'Hôtels et compagnies de croisière.' },
    ],
    en: [
      { icon: Award, title: 'Precise diagnosis', desc: 'Understand your challenges before proposing.' },
      { icon: BadgeCheck, title: 'Actionable programs', desc: 'Measurable content, results-oriented.' },
      { icon: HeartHandshake, title: 'Human partnership', desc: 'Hands-on support at every stage.' },
      { icon: Building2, title: 'Trusted partners', desc: 'Hotels and cruise lines.' },
    ],
  }[lang]

  return (
    <section className="section-pad">
      <div className="section-wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div>
          <SectionHeading
            eyebrow={tr(lang, T.why.eyebrow)}
            title={tr(lang, T.why.title)}
            description={tr(lang, T.why.body)}
          />
          <ul className="mt-2 flex flex-col gap-3">
            {tr(lang, T.why.points).map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm font-medium">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--brand-teal)]" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full bg-[var(--brand-teal)]/15 blur-2xl" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 -left-10 size-52 rounded-full bg-[var(--brand-sky)]/15 blur-2xl" />

          <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-gradient-to-br from-[var(--brand-mist)] via-background to-[var(--brand-mist)] p-6 shadow-[0_22px_60px_rgb(10_42_102_/_10%)] sm:p-8">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[var(--brand-teal)] via-[var(--brand-sky)] to-[var(--brand-navy)]" />

            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-teal)]/25 bg-[var(--brand-teal)]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#0d8a72]">
                <CheckCircle2 className="size-3.5" aria-hidden="true" />
                {lang === 'fr' ? 'Partenaires actifs' : 'Active partners'}
              </span>
              <span className="font-mono text-[11px] font-bold text-muted-foreground">
                50+ {lang === 'fr' ? 'secteurs' : 'industries'}
              </span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {pillars.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="group rounded-2xl border border-border/70 bg-background/80 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--brand-sky)]/50 hover:shadow-md"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] transition-colors group-hover:bg-[var(--brand-blue)] group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 text-sm font-semibold tracking-tight">{title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 border-t border-border/70 pt-5 text-sm leading-relaxed text-muted-foreground">
              {lang === 'fr'
                ? 'Des partenaires hôteliers et des compagnies de croisière nous font confiance pour recruter et former leurs équipes.'
                : 'Hotel partners and cruise lines trust us to recruit and train their teams.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}