'use client'

import { useState } from 'react'
import { Check, Mail, PhoneCall } from 'lucide-react'
import { useI18n, tr } from '../../app/i18n'
import { SectionHeading, T } from './shared'

function ConsultantPhoto({
  photo,
  initials,
  tone,
  name,
}: {
  photo?: string
  initials: string
  tone: string
  name: string
}) {
  const [failed, setFailed] = useState(false)
  const showPhoto = Boolean(photo) && !failed

  if (showPhoto) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photo}
        alt={`Portrait de ${name}`}
        onError={() => setFailed(true)}
        loading="lazy"
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={`Portrait de ${name}`}
      className={`flex h-full w-full items-center justify-center ${
        tone === 'avatar-teal'
          ? 'bg-gradient-to-br from-[#0d8a72] to-[var(--brand-teal)]'
          : 'bg-gradient-to-br from-[var(--brand-navy)] to-[var(--brand-blue)]'
      }`}
    >
      <span className="text-3xl font-extrabold tracking-tight text-white/90">
        {initials}
      </span>
    </div>
  )
}

export function TeamSection() {
  const { lang } = useI18n()
  const people = tr(lang, T.team.people)

  return (
    <section id="equipe" className="section-pad bg-muted/55">
      <div className="section-wrap">
        <SectionHeading
          eyebrow={tr(lang, T.team.eyebrow)}
          title={tr(lang, T.team.title)}
          description={tr(lang, T.team.description)}
        />

        <div className="grid gap-6 md:grid-cols-2">
          {people.map((person) => {
            const isTeal = person.tone === 'avatar-teal'
            return (
              <article
                key={person.name}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--brand-sky)_45%,var(--border))] hover:shadow-[0_22px_50px_rgb(10_42_102_/_10%)]"
              >
                {/* Liseré supérieur dégradé */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 z-10 h-1.5 ${
                    isTeal
                      ? 'bg-gradient-to-r from-[var(--brand-teal)] via-[var(--brand-sky)] to-[var(--brand-blue)]'
                      : 'bg-gradient-to-r from-[var(--brand-navy)] via-[var(--brand-blue)] to-[var(--brand-sky)]'
                  }`}
                />

                {/* Layout : centré sur mobile, en ligne sur desktop */}
                <div className="flex flex-col items-center gap-4 p-5 text-center sm:flex-row sm:items-start sm:gap-5 sm:p-6 sm:text-left">
                  {/* Photo : carrée arrondie sur mobile, portrait 3:4 sur desktop */}
                  <div
                    className={`relative size-32 shrink-0 overflow-hidden rounded-2xl ring-2 ring-[var(--brand-sky)]/20 shadow-md sm:aspect-[3/4] sm:h-auto sm:w-36 sm:rounded-xl ${
                      isTeal
                        ? 'bg-gradient-to-br from-[#0d8a72]/15 to-[var(--muted)]'
                        : 'bg-gradient-to-br from-[var(--brand-navy)]/15 to-[var(--muted)]'
                    }`}
                  >
                    <ConsultantPhoto
                      photo={person.photo}
                      initials={person.initials}
                      tone={person.tone}
                      name={person.name}
                    />
                    <span
                      className={`absolute left-2 top-2 z-10 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[.12em] text-white shadow-sm backdrop-blur ${
                        isTeal ? 'bg-[#0d8a72]/85' : 'bg-[var(--brand-navy)]/85'
                      }`}
                    >
                      {tr(lang, T.team.role)}
                    </span>
                  </div>

                  {/* Infos */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                      {person.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-muted-foreground">
                      {person.role}
                    </p>

                    <div className="mt-3 flex items-start justify-center gap-2 text-sm font-medium sm:justify-start">
                      <Check
                        className={`mt-0.5 size-4 shrink-0 ${
                          isTeal ? 'text-[var(--brand-teal)]' : 'text-[var(--brand-blue)]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{person.specialty}</span>
                    </div>

                    <div className="mt-3 flex flex-wrap justify-center gap-1.5 sm:justify-start">
                      {person.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-background px-2 py-0.5 text-[11px] font-semibold text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Pied d'actions */}
                <div className="flex items-center justify-between gap-3 border-t border-border/70 bg-muted/40 px-5 py-3 sm:px-6">
                  <a
                    href={person.phoneHref}
                    className="inline-flex min-w-0 items-center gap-1.5 truncate text-xs font-semibold text-foreground/80 transition-colors hover:text-[var(--brand-blue)]"
                    aria-label={`Appeler ${person.name}`}
                  >
                    <PhoneCall className="size-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{person.phone}</span>
                  </a>

                  <div className="flex shrink-0 items-center gap-2">
                    <a
                      href={person.phoneHref}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand-navy)] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[var(--brand-blue)]"
                      aria-label={`${tr(lang, T.team.contactCta)} ${person.name}`}
                    >
                      <PhoneCall className="size-3.5" aria-hidden="true" />
                      {tr(lang, T.team.contactCta)}
                    </a>
                    <a
                      href={`mailto:${person.email}`}
                      className="grid size-8 place-items-center rounded-lg border border-border bg-background text-[var(--brand-blue)] transition-colors hover:bg-muted"
                      aria-label={`Email ${person.name}`}
                    >
                      <Mail className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}