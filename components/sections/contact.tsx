'use client'

import {
  Check, Clock, Mail, MessageCircle, PhoneCall, ShieldCheck, Sparkles, Users,
} from 'lucide-react'
import { ContactForm } from '../../app/forms'
import { useI18n, tr } from '../../app/i18n'
import { T } from './shared'

/* ------------------------------------------------------------------ */
/*  Copy local — spécifique à la section Contact                       */
/* ------------------------------------------------------------------ */

const L = {
  badge: { fr: 'Réponse rapide', en: 'Fast reply' },
  reasonsTitle: { fr: 'Pourquoi nous écrire', en: 'Why reach out' },
  reasons: {
    fr: [
      'Analyse gratuite de vos besoins en formation',
      'Devis personnalisé sous 48 h',
      'Échange direct avec un consultant senior',
    ],
    en: [
      'Free analysis of your training needs',
      'Tailored quote within 48 h',
      'Direct conversation with a senior consultant',
    ],
  },
  reassurance: {
    fr: [
      'Consultation gratuite',
      'Sans engagement',
      'Réponse sous 24 h ouvrées',
    ],
    en: [
      'Free consultation',
      'No commitment',
      'Reply within 1 business day',
    ],
  },
  replyBadge: { fr: 'Réponse sous 24 h', en: 'Reply within 24 h' },
  emailLabel: { fr: 'Écrivez-nous', en: 'Write to us' },
  phoneLabel: { fr: 'Échangeons directement', en: 'Talk to us directly' },
  ctaHint: {
    fr: 'Champs marqués d’un astérisque obligatoires.',
    en: 'Fields marked with an asterisk are required.',
  },
} as const

export function ContactSection() {
  const { lang } = useI18n()

  return (
    <section id="contact" className="section-pad">
      <div className="section-wrap">
        <div className="contact-layout">
          {/* ---------- Colonne gauche : présentation & canaux ---------- */}
          <div className="contact-copy">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-teal)]/25 bg-[var(--brand-teal)]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#0d8a72]">
              <Sparkles className="size-3.5" aria-hidden="true" />
              {L.badge[lang]}
            </span>

            <p className="eyebrow mt-4">{tr(lang, T.contact.eyebrow)}</p>
            <h2 className="section-title text-balance">{tr(lang, T.contact.title)}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{tr(lang, T.contact.body)}</p>

            {/* Raisons de nous contacter */}
            <ul className="mt-6 flex flex-col gap-2.5">
              {L.reasons[lang].map((r) => (
                <li key={r} className="flex items-start gap-2 text-sm font-medium">
                  <Check className="mt-0.5 size-4 shrink-0 text-[var(--brand-teal)]" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>

            {/* Canaux de contact */}
            <div className="mt-8 flex flex-col gap-3">
              <a
                className="contact-detail group flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[var(--brand-sky)]/50 hover:shadow-md"
                href="mailto:innovateinsightsreach@gmail.com"
                aria-label={`Email ${tr(lang, T.contact.write)}`}
              >
                <span className="detail-icon transition-colors group-hover:bg-[var(--brand-blue)] group-hover:text-white">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <small className="block text-[11px] font-bold uppercase tracking-[.12em] text-muted-foreground">
                    {tr(lang, T.contact.write)}
                  </small>
                  <strong className="block break-words text-sm font-semibold">
                    innovateinsightsreach@gmail.com
                  </strong>
                </span>
              </a>

              <div className="contact-detail flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-sm">
                <span className="detail-icon">
                  <PhoneCall className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <small className="block text-[11px] font-bold uppercase tracking-[.12em] text-muted-foreground">
                    {tr(lang, T.contact.direct)}
                  </small>
                  <strong className="block text-sm font-semibold leading-snug">
                    Hatem · <a className="hover:text-[var(--brand-blue)]" href="tel:+21654716442">+216 54 716 442</a>
                    <br />
                    Mohamed · <a className="hover:text-[var(--brand-blue)]" href="tel:+97450528231">+974 50 528 231</a>
                  </strong>
                </span>
              </div>
            </div>

            {/* Réassurance */}
            <ul className="mt-6 flex flex-wrap gap-2">
              {L.reassurance[lang].map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-[11px] font-semibold text-muted-foreground"
                >
                  <ShieldCheck className="size-3.5 text-[var(--brand-teal)]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- Colonne droite : formulaire ---------- */}
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-[var(--brand-teal)]/15 blur-2xl"
            />

            <div className="contact-form-card relative overflow-hidden rounded-2xl border border-border bg-card">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[var(--brand-navy)] via-[var(--brand-blue)] to-[var(--brand-sky)]"
              />

              <div className="mb-5 flex items-start justify-between gap-3">
                <div>
                  <span className="eyebrow">{tr(lang, T.contact.eyebrow)}</span>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                    {tr(lang, T.contact.title)}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{L.ctaHint[lang]}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--brand-teal)]/25 bg-[var(--brand-teal)]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-[#0d8a72]">
                  <Clock className="size-3.5" aria-hidden="true" />
                  {L.replyBadge[lang]}
                </span>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}