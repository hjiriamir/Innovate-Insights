'use client'

import { Quote, Star } from 'lucide-react'
import { useI18n, tr } from '../../app/i18n'
import { SectionHeading, T } from './shared'

/* ------------------------------------------------------------------ */
/*  Copy local — spécifique à la section Témoignages                   */
/* ------------------------------------------------------------------ */

const L = {
  rating: { fr: '4.9/5', en: '4.9/5' },
  ratingLabel: {
    fr: 'Satisfaction moyenne des participants',
    en: 'Average participant satisfaction',
  },
  ratingSub: {
    fr: 'sur l’ensemble des formations 2024',
    en: 'across all 2024 training programs',
  },
  badges: {
    fr: ['Hôtellerie', 'Croisière', 'F&B'],
    en: ['Hospitality', 'Cruise', 'F&B'],
  },
} as const

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function TestimonialsSection() {
  const { lang } = useI18n()
  const items = tr(lang, T.testimonials.items)

  return (
    <section className="section-pad">
      <div className="section-wrap">
        <SectionHeading
          center
          eyebrow={tr(lang, T.testimonials.eyebrow)}
          title={tr(lang, T.testimonials.title)}
        />

        {/* Bandeau de satisfaction */}
        <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:justify-between sm:p-6">
          <div className="flex items-center gap-4">
            <p className="text-4xl font-bold tracking-tight text-[var(--brand-navy)]">
              {L.rating[lang]}
            </p>
            <div>
              <div className="flex gap-0.5 text-[var(--brand-orange)]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-sm font-semibold">{L.ratingLabel[lang]}</p>
              <p className="text-xs text-muted-foreground">{L.ratingSub[lang]}</p>
            </div>
          </div>
        </div>

        {/* Grille de témoignages */}
        <div className="grid gap-5 md:grid-cols-3">
          {items.map((t, index) => (
            <figure
              key={t.author}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--brand-sky)_45%,var(--border))] hover:shadow-[0_22px_50px_rgb(10_42_102_/_10%)]"
            >
              {/* Liseré supérieur dégradé */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--brand-teal)] via-[var(--brand-sky)] to-[var(--brand-blue)]"
              />

              {/* Guillemet décoratif */}
              <Quote
                aria-hidden="true"
                className="absolute right-5 top-5 size-10 text-[var(--brand-teal)]/15"
              />

              {/* Badge de secteur */}
              <span className="inline-flex w-fit items-center rounded-full bg-[var(--brand-teal)]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[.12em] text-[#0d8a72]">
                {L.badges[lang][index % L.badges[lang].length]}
              </span>

              {/* Étoiles */}
              <div
                className="mt-4 flex gap-1 text-[var(--brand-orange)]"
                aria-label={`${5} / 5`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </div>

              {/* Citation */}
              <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-foreground/90">
                “{t.quote}”
              </blockquote>

              {/* Pied : auteur */}
              <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[var(--brand-navy)] to-[var(--brand-blue)] text-xs font-bold text-white shadow-sm"
                >
                  {initialsOf(t.author)}
                </span>
                <span className="min-w-0">
                  <strong className="block truncate text-sm font-semibold">{t.author}</strong>
                  <span className="block truncate text-xs text-muted-foreground">{t.company}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}