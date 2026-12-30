'use client'

import {
  Check, Clock, FileText, GraduationCap, Languages as LangIcon,
  MessageSquare, Ship, Sparkles,
} from 'lucide-react'
import { CandidateForm } from '../../app/forms'
import { useI18n, tr } from '../../app/i18n'
import { T } from './shared'

/* ------------------------------------------------------------------ */
/*  Copy local — spécifique à cette section                            */
/* ------------------------------------------------------------------ */

const L = {
  badge: { fr: 'Processus complet', en: 'End-to-end process' },
  stepsTitle: { fr: 'Votre parcours', en: 'Your journey' },
  steps: {
    fr: [
      { icon: FileText, title: 'Candidature', desc: 'CV + formulaire en 2 minutes' },
      { icon: MessageSquare, title: 'Entretien', desc: 'Préparation ciblée avec nos consultants' },
      { icon: Ship, title: 'Embarquement', desc: 'Formation pour réussir à bord' },
    ],
    en: [
      { icon: FileText, title: 'Application', desc: 'CV + form in 2 minutes' },
      { icon: MessageSquare, title: 'Interview', desc: 'Targeted prep with our consultants' },
      { icon: Ship, title: 'Embarkation', desc: 'Training to succeed on board' },
    ],
  },
  benefitsTitle: { fr: 'Ce que vous recevez', en: 'What you get' },
  benefits: {
    fr: [
      'Accompagnement personnalisé du dossier au départ',
      'Mise en relation avec nos compagnies partenaires',
      'Formation ciblée pour réussir votre prise de poste',
    ],
    en: [
      'Personal support from application to departure',
      'Introduction to our partner cruise lines',
      'Targeted training to succeed in your new role',
    ],
  },
  replyBadge: { fr: 'Réponse sous 48 h', en: 'Reply within 48 h' },
} as const

export function CruiseSection() {
  const { lang } = useI18n()
  const steps = L.steps[lang]

  return (
    <section id="croisiere" className="section-pad">
      <div className="section-wrap">
        <div className="cruise-panel">
          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-16">
            {/* ---------- Colonne gauche : présentation ---------- */}
            <div className="flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-sky)]/25 bg-[var(--brand-sky)]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-[var(--brand-blue)]">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  {L.badge[lang]}
                </span>

                <p className="eyebrow mt-4">{tr(lang, T.cruise.eyebrow)}</p>
                <h2 className="section-title text-balance">{tr(lang, T.cruise.title)}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{tr(lang, T.cruise.body)}</p>
              </div>

              {/* Étapes du parcours */}
              <div className="mt-8">
                <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[var(--brand-teal)]">
                  {L.stepsTitle[lang]}
                </p>
                <ol className="mt-3 flex flex-col gap-2.5">
                  {steps.map(({ icon: Icon, title, desc }, i) => (
                    <li
                      key={title}
                      className="flex items-start gap-3 rounded-xl border border-border/70 bg-background/70 p-3"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--brand-navy)] text-white shadow-sm">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="flex items-center gap-2 text-sm font-semibold">
                          <span className="font-mono text-[10px] text-muted-foreground">
                            0{i + 1}
                          </span>
                          {title}
                        </p>
                        <p className="mt-0.5 text-[12px] leading-relaxed text-muted-foreground">
                          {desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Encart bénéfices */}
              <div className="mt-6 rounded-xl bg-background/70 p-5 ring-1 ring-border">
                <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[var(--brand-teal)]">
                  {L.benefitsTitle[lang]}
                </p>
                <ul className="mt-3 flex flex-col gap-2">
                  {L.benefits[lang].map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm leading-relaxed">
                      <Check className="mt-0.5 size-4 shrink-0 text-[var(--brand-teal)]" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ---------- Colonne droite : formulaire ---------- */}
            <div className="relative">
              {/* Halo décoratif */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-[var(--brand-teal)]/15 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                {/* Bandeau dégradé en haut */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[var(--brand-navy)] via-[var(--brand-blue)] to-[var(--brand-sky)]"
                />

                <div className="p-5 sm:p-8">
                  <div className="mb-7 flex items-start justify-between gap-3">
                    <div>
                      <span className="eyebrow">{tr(lang, T.cruise.formEyebrow)}</span>
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                        {tr(lang, T.cruise.formTitle)}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {tr(lang, T.cruise.formHint)}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--brand-teal)]/25 bg-[var(--brand-teal)]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-[#0d8a72]">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {L.replyBadge[lang]}
                    </span>
                  </div>

                  <CandidateForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}