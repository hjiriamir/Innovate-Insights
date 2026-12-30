'use client'

import {
  ArrowRight, ClipboardList, Rocket, GraduationCap, LineChart,
} from 'lucide-react'
import { useI18n, tr } from '../app/i18n'

/* ------------------------------------------------------------------ */
/*  Copy bilingue — méthode                                            */
/* ------------------------------------------------------------------ */

export const TMethod = {
  eyebrow: { fr: 'Une démarche claire', en: 'A clear approach' },
  title: { fr: 'De votre besoin à la progression', en: 'From your need to real progress' },
  description: {
    fr: 'Un accompagnement structuré, avec des échanges réguliers à chaque étape.',
    en: 'A structured engagement, with regular check-ins at every stage.',
  },
  cta: { fr: 'Discuter de votre besoin', en: 'Discuss your need' },
  stepLabel: { fr: 'Étape', en: 'Step' },
  steps: {
    fr: [
      {
        number: '01',
        icon: 'clipboard',
        title: 'Analyse des besoins',
        description: 'Nous échangeons avec vous pour comprendre vos objectifs et priorités.',
        detail: 'Entretien de cadrage gratuit, périmètre, public, contraintes et indicateurs de succès.',
      },
      {
        number: '02',
        icon: 'rocket',
        title: 'Mise en œuvre',
        description: 'Une approche agile, avec des points d’étape réguliers.',
        detail: 'Co-construction du programme, validation des contenus et planification des sessions.',
      },
      {
        number: '03',
        icon: 'graduation',
        title: 'Formation',
        description: 'Sur site ou à distance, selon les besoins de vos équipes.',
        detail: 'Animation concrète, mises en situation, supports remis aux participants.',
      },
      {
        number: '04',
        icon: 'chart',
        title: 'Suivi',
        description: 'Un suivi des résultats pour accompagner la progression.',
        detail: 'Évaluation à chaud, bilan à froid et recommandations pour la suite.',
      },
    ],
    en: [
      {
        number: '01',
        icon: 'clipboard',
        title: 'Needs analysis',
        description: 'We talk with you to understand your goals and priorities.',
        detail: 'Free scoping interview, scope, audience, constraints and success indicators.',
      },
      {
        number: '02',
        icon: 'rocket',
        title: 'Implementation',
        description: 'An agile approach with regular milestone reviews.',
        detail: 'Co-building the program, validating content and scheduling sessions.',
      },
      {
        number: '03',
        icon: 'graduation',
        title: 'Training',
        description: 'On-site or remote, according to your teams’ needs.',
        detail: 'Hands-on delivery, role-play, and materials shared with participants.',
      },
      {
        number: '04',
        icon: 'chart',
        title: 'Follow-up',
        description: 'Results tracking to support continuous progress.',
        detail: 'Immediate feedback, follow-up review and recommendations for what comes next.',
      },
    ],
  },
} as const

const stepIcons = {
  clipboard: ClipboardList,
  rocket: Rocket,
  graduation: GraduationCap,
  chart: LineChart,
} as const

type StepIconKey = keyof typeof stepIcons

function SectionHeading({
  eyebrow, title, description, center = false,
}: {
  eyebrow: string
  title: string
  description?: string
  center?: boolean
}) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title text-balance">{title}</h2>
      {description && (
        <p className={`mt-4 max-w-xl leading-relaxed text-muted-foreground ${center ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  )
}

export function MethodSection() {
  const { lang } = useI18n()
  const steps = tr(lang, TMethod.steps) as readonly {
    number: string
    icon: string
    title: string
    description: string
    detail: string
  }[]

  return (
    <section id="methode" className="section-pad bg-muted/55">
      <div className="section-wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={tr(lang, TMethod.eyebrow)}
            title={tr(lang, TMethod.title)}
            description={tr(lang, TMethod.description)}
          />
          <a
            href="#contact"
            className="hidden shrink-0 items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-[var(--brand-navy)] shadow-sm transition-colors hover:border-[var(--brand-sky)] hover:bg-background lg:inline-flex"
          >
            {tr(lang, TMethod.cta)}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        {/* Timeline desktop + cartes mobile */}
        <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Ligne horizontale de liaison sur desktop */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-9 hidden h-0.5 bg-gradient-to-r from-[var(--brand-teal)] via-[var(--brand-sky)] to-[var(--brand-orange)] opacity-30 lg:block"
          />

          {steps.map((step, index) => {
            const Icon = stepIcons[(step.icon as StepIconKey) ?? 'clipboard'] ?? ClipboardList
            const isLast = index === steps.length - 1
            return (
              <li key={step.number} className="relative flex">
                <article
                  className="method-card group flex w-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--brand-sky)_45%,var(--border))] hover:shadow-[0_22px_50px_rgb(10_42_102_/_10%)]"
                >
                  {/* Liseré dégradé en bas (existant) + accent au hover */}
                  <span className="method-line" aria-hidden="true" />

                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="relative z-10 grid size-11 place-items-center rounded-xl bg-[var(--brand-navy)] text-white shadow-md ring-4 ring-[var(--card)]"
                      aria-hidden="true"
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-xs font-bold tracking-wider text-muted-foreground">
                      {step.number}
                    </span>
                  </div>

                  <p className="mt-5 text-[10px] font-bold uppercase tracking-[.16em] text-[var(--brand-teal)]">
                    {tr(lang, TMethod.stepLabel)} {step.number}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>

                  <div className="mt-4 rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-[12px] leading-relaxed text-muted-foreground">
                    {step.detail}
                  </div>

                  {!isLast && (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute -right-5 top-9 hidden size-4 text-[var(--brand-sky)]/50 lg:block"
                    />
                  )}
                </article>
              </li>
            )
          })}
        </ol>

        {/* CTA mobile */}
        <div className="mt-8 lg:hidden">
          <a
            href="#contact"
            className="button-primary w-full sm:w-auto"
          >
            {tr(lang, TMethod.cta)}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}