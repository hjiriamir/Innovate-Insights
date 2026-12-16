'use server'

export type SubmissionResult = { success: boolean; message: string }

const MSG = {
  required: {
    fr: 'Veuillez remplir tous les champs obligatoires.',
    en: 'Please fill in all required fields.',
  },
  consent: {
    fr: 'Votre consentement est requis pour envoyer la candidature.',
    en: 'Your consent is required to submit the application.',
  },
  cvSize: { fr: 'Le CV ne doit pas dépasser 5 Mo.', en: 'Your résumé must not exceed 5 MB.' },
  cvType: { fr: 'Veuillez joindre un CV au format PDF, DOC ou DOCX.', en: 'Please attach a PDF, DOC or DOCX résumé.' },
  candidateOk: {
    fr: 'Merci ! Votre candidature a bien été prise en compte.',
    en: 'Thank you! Your application has been received.',
  },
  contactOk: { fr: 'Merci, votre demande a bien été envoyée.', en: 'Thank you, your request has been sent.' },
}

const pick = (lang: string, m: { fr: string; en: string }) => (lang === 'en' ? m.en : m.fr)

export async function submitCandidate(formData: FormData): Promise<SubmissionResult> {
  const lang = String(formData.get('lang') ?? 'fr')
  const required = ['fullName', 'email', 'phone', 'country', 'role', 'experience']
  if (required.some((key) => !String(formData.get(key) ?? '').trim())) {
    return { success: false, message: pick(lang, MSG.required) }
  }
  if (!['on', 'true'].includes(String(formData.get('consent')))) {
    return { success: false, message: pick(lang, MSG.consent) }
  }
  const cv = formData.get('cv')
  if (cv instanceof File && cv.size > 0) {
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ]
    if (cv.size > 5 * 1024 * 1024) return { success: false, message: pick(lang, MSG.cvSize) }
    if (!allowedTypes.includes(cv.type)) return { success: false, message: pick(lang, MSG.cvType) }
  }

  // TODO: Persist candidate in Supabase + CV in Storage, notify via Resend.
  console.info('Candidature reçue', { email: formData.get('email'), role: formData.get('role') })
  return { success: true, message: pick(lang, MSG.candidateOk) }
}

export async function submitContact(formData: FormData): Promise<SubmissionResult> {
  const lang = String(formData.get('lang') ?? 'fr')
  if (
    !String(formData.get('name') ?? '').trim() ||
    !String(formData.get('email') ?? '').trim() ||
    !String(formData.get('need') ?? '').trim()
  ) {
    return { success: false, message: pick(lang, MSG.required) }
  }
  // TODO: Persist inquiry and notify team with Resend.
  console.info('Demande de contact reçue', { email: formData.get('email') })
  return { success: true, message: pick(lang, MSG.contactOk) }
}