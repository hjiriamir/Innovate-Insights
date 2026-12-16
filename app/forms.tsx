'use client'

import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { submitCandidate, submitContact, type SubmissionResult } from './actions'
import { ArrowRight, CheckCircle2, UploadCloud } from 'lucide-react'
import { useI18n } from './i18n'

const L = {
  fullName: { fr: 'Veuillez saisir votre nom complet.', en: 'Please enter your full name.' },
  email: { fr: 'Veuillez saisir une adresse e-mail valide.', en: 'Please enter a valid email address.' },
  phone: { fr: 'Veuillez saisir un numéro valide.', en: 'Please enter a valid phone number.' },
  country: { fr: 'Veuillez indiquer votre pays de résidence.', en: 'Please enter your country of residence.' },
  role: { fr: 'Veuillez choisir un poste visé.', en: 'Please choose a target role.' },
  experience: { fr: 'Veuillez choisir votre expérience.', en: 'Please choose your experience.' },
  consent: { fr: 'Votre consentement est requis.', en: 'Your consent is required.' },
  name: { fr: 'Veuillez saisir votre nom.', en: 'Please enter your name.' },
  need: { fr: 'Décrivez brièvement votre besoin.', en: 'Briefly describe your need.' },
} as const

const candidateSchema = z.object({
  fullName: z.string().min(2, L.fullName.fr),
  email: z.email(L.email.fr),
  phone: z.string().min(7, L.phone.fr),
  country: z.string().min(2, L.country.fr),
  role: z.string().min(1, L.role.fr),
  experience: z.string().min(1, L.experience.fr),
  languages: z.array(z.string()),
  message: z.string().optional(),
  consent: z.literal(true, { error: L.consent.fr }),
})
type CandidateValues = z.infer<typeof candidateSchema>

const contactSchema = z.object({
  name: z.string().min(2, L.name.fr),
  company: z.string().optional(),
  email: z.email(L.email.fr),
  phone: z.string().optional(),
  need: z.string().min(5, L.need.fr),
})
type ContactValues = z.infer<typeof contactSchema>

function StatusMessage({ result }: { result: SubmissionResult | null }) {
  if (!result) return null
  return (
    <p role="status" aria-live="polite" className={`mt-4 flex items-start gap-2 text-sm font-medium ${result.success ? 'text-teal-700 dark:text-teal-300' : 'text-red-700 dark:text-red-300'}`}>
      <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {result.message}
    </p>
  )
}

const ROLE_OPTIONS = {
  fr: ['Restauration / service en salle', 'Cuisine', 'Bar / boissons', 'Réception / accueil', 'Housekeeping', 'Autre'],
  en: ['F&B / front of house', 'Kitchen', 'Bar / beverages', 'Reception / front office', 'Housekeeping', 'Other'],
}
const EXP_OPTIONS = {
  fr: ['Débutant', '1 à 3 ans', 'Plus de 3 ans'],
  en: ['Beginner', '1–3 years', '3+ years'],
}
const LANG_OPTIONS = {
  fr: ['Français', 'Anglais', 'Arabe'],
  en: ['French', 'English', 'Arabic'],
}

export function CandidateForm() {
  const { lang } = useI18n()
  const [result, setResult] = useState<SubmissionResult | null>(null)
  const [pending, setPending] = useState(false)
  const statusRef = useRef<HTMLDivElement>(null)

  const { register, handleSubmit, formState: { errors } } = useForm<CandidateValues>({
    resolver: zodResolver(candidateSchema),
    defaultValues: { languages: [] },
  })

  const onSubmit = async (values: CandidateValues) => {
    setPending(true); setResult(null)
    const data = new FormData()
    Object.entries(values).forEach(([key, value]) => data.set(key, Array.isArray(value) ? value.join(', ') : String(value)))
    const file = (document.getElementById('cv-upload') as HTMLInputElement | null)?.files?.[0]
    if (file) data.set('cv', file)
    const response = await submitCandidate(data)
    setResult(response); setPending(false)
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  const t = (fr: string, en: string) => (lang === 'fr' ? fr : en)

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field"><span>{t('Nom complet', 'Full name')} <b>*</b></span>
          <input className="form-control" autoComplete="name" {...register('fullName')} aria-invalid={!!errors.fullName} />
          {errors.fullName && <small>{t(L.fullName.fr, L.fullName.en)}</small>}
        </label>
        <label className="field"><span>{t('E-mail', 'Email')} <b>*</b></span>
          <input className="form-control" type="email" autoComplete="email" {...register('email')} aria-invalid={!!errors.email} />
          {errors.email && <small>{t(L.email.fr, L.email.en)}</small>}
        </label>
        <label className="field"><span>{t('Téléphone / WhatsApp', 'Phone / WhatsApp')} <b>*</b></span>
          <input className="form-control" type="tel" autoComplete="tel" {...register('phone')} aria-invalid={!!errors.phone} />
          {errors.phone && <small>{t(L.phone.fr, L.phone.en)}</small>}
        </label>
        <label className="field"><span>{t('Pays de résidence', 'Country of residence')} <b>*</b></span>
          <input className="form-control" autoComplete="country-name" {...register('country')} aria-invalid={!!errors.country} />
          {errors.country && <small>{t(L.country.fr, L.country.en)}</small>}
        </label>
        <label className="field"><span>{t('Poste visé', 'Target role')} <b>*</b></span>
          <select className="form-control" defaultValue="" {...register('role')} aria-invalid={!!errors.role}>
            <option value="" disabled>{t('Choisir un poste', 'Choose a role')}</option>
            {ROLE_OPTIONS[lang].map((v) => <option key={v}>{v}</option>)}
          </select>
          {errors.role && <small>{t(L.role.fr, L.role.en)}</small>}
        </label>
        <label className="field"><span>{t('Expérience', 'Experience')} <b>*</b></span>
          <select className="form-control" defaultValue="" {...register('experience')} aria-invalid={!!errors.experience}>
            <option value="" disabled>{t('Choisir votre expérience', 'Choose your experience')}</option>
            {EXP_OPTIONS[lang].map((v) => <option key={v}>{v}</option>)}
          </select>
          {errors.experience && <small>{t(L.experience.fr, L.experience.en)}</small>}
        </label>
      </div>

      <fieldset className="field">
        <legend>{t('Langues parlées', 'Languages spoken')}</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1">
          {LANG_OPTIONS[lang].map((language) => (
            <label key={language} className="flex items-center gap-2 text-sm">
              <input type="checkbox" value={language} {...register('languages')} className="size-4 accent-[var(--brand-teal)]" />
              {language}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span>{t('CV (PDF, DOC ou DOCX, 5 Mo maximum)', 'Résumé (PDF, DOC or DOCX, max 5 MB)')}</span>
        <span className="flex items-center gap-3 rounded-xl border border-dashed border-border bg-muted/40 px-4 py-3">
          <UploadCloud aria-hidden="true" className="size-5 text-[var(--brand-blue)]" />
          <input id="cv-upload" name="cv" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-[var(--brand-navy)] file:px-3 file:py-2 file:text-white" />
        </span>
      </label>

      <label className="field">
        <span>{t('Message (facultatif)', 'Message (optional)')}</span>
        <textarea className="form-control min-h-28 resize-y" {...register('message')} />
      </label>

      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" className="mt-1 size-4 accent-[var(--brand-teal)]" {...register('consent')} aria-invalid={!!errors.consent} />
        <span>
          {t(
            'J’accepte que mes données soient utilisées pour traiter ma candidature.',
            'I agree that my data may be used to process my application.',
          )} <b>*</b>
          {errors.consent && <small className="block">{t(L.consent.fr, L.consent.en)}</small>}
        </span>
      </label>

      <div ref={statusRef} tabIndex={-1}><StatusMessage result={result} /></div>

      <button className="button-primary w-full sm:w-fit" type="submit" disabled={pending}>
        {pending ? t('Envoi en cours…', 'Sending…') : t('Envoyer ma candidature', 'Send my application')}
        <ArrowRight aria-hidden="true" className="size-4" />
      </button>
    </form>
  )
}

export function ContactForm() {
  const { lang } = useI18n()
  const [result, setResult] = useState<SubmissionResult | null>(null)
  const [pending, setPending] = useState(false)
  const statusRef = useRef<HTMLDivElement>(null)

  const { register, handleSubmit, formState: { errors } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (values: ContactValues) => {
    setPending(true); setResult(null)
    const data = new FormData(); Object.entries(values).forEach(([key, value]) => data.set(key, value ?? ''))
    const response = await submitContact(data); setResult(response); setPending(false)
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  const t = (fr: string, en: string) => (lang === 'fr' ? fr : en)

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field"><span>{t('Nom', 'Name')} <b>*</b></span>
          <input className="form-control" autoComplete="name" {...register('name')} aria-invalid={!!errors.name} />
          {errors.name && <small>{t(L.name.fr, L.name.en)}</small>}
        </label>
        <label className="field"><span>{t('Entreprise', 'Company')}</span>
          <input className="form-control" autoComplete="organization" {...register('company')} />
        </label>
        <label className="field"><span>{t('E-mail', 'Email')} <b>*</b></span>
          <input className="form-control" type="email" autoComplete="email" {...register('email')} aria-invalid={!!errors.email} />
          {errors.email && <small>{t(L.email.fr, L.email.en)}</small>}
        </label>
        <label className="field"><span>{t('Téléphone', 'Phone')}</span>
          <input className="form-control" type="tel" autoComplete="tel" {...register('phone')} />
        </label>
      </div>
      <label className="field"><span>{t('Votre besoin', 'Your need')} <b>*</b></span>
        <textarea className="form-control min-h-32 resize-y" {...register('need')} aria-invalid={!!errors.need} />
        {errors.need && <small>{t(L.need.fr, L.need.en)}</small>}
      </label>
      <div ref={statusRef} tabIndex={-1}><StatusMessage result={result} /></div>
      <button className="button-primary w-full sm:w-fit" type="submit" disabled={pending}>
        {pending ? t('Envoi en cours…', 'Sending…') : t('Parlons de votre projet', 'Let’s talk about your project')}
        <ArrowRight aria-hidden="true" className="size-4" />
      </button>
    </form>
  )
}