'use client'

import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react'
import { useI18n, tr } from '../../app/i18n'
import { SectionHeading, T } from './shared'

export function FaqSection() {
  const { lang } = useI18n()
  const items = tr(lang, T.faq.items) as readonly (readonly [string, string])[]

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }

  return (
    <section className="section-pad bg-muted/55">
      <div className="section-wrap max-w-5xl">
        <SectionHeading center eyebrow={tr(lang, T.faq.eyebrow)} title={tr(lang, T.faq.title)} />

        {/* items-start empêche les cartes voisines de s'étirer en hauteur */}
        <div className="grid items-start gap-3 md:grid-cols-2 md:gap-4">
          {items.map(([q, a], index) => (
            <details key={q} className="faq-item group" open={index === 0}>
              <summary>
                <span className="flex items-center gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[var(--brand-navy)] font-mono text-[10px] font-bold text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-left">{q}</span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[var(--brand-sky)] transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--brand-blue)]/10 text-[var(--brand-blue)]">
              <HelpCircle className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold tracking-tight">{tr(lang, T.faq.ctaTitle)}</p>
              <p className="mt-1 text-sm text-muted-foreground">{tr(lang, T.faq.ctaBody)}</p>
            </div>
          </div>
          <a href="#contact" className="button-primary shrink-0">
            {tr(lang, T.faq.ctaLabel)} <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  )
}