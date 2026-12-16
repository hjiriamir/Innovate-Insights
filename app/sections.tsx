'use client'

import { useEffect, useState, useEffect as useEffectReact, useRef } from 'react'
import Link from 'next/link'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BadgeCheck, BriefcaseBusiness, Building2,
  Check, CheckCircle2, Compass, GraduationCap, HeartHandshake, Hotel, Languages as LangIcon,
  Menu, MessageCircle, Plane, ShieldCheck, Sparkles, Star, Sun, Users, X, PhoneCall, Mail, X as CloseIcon, Clock, Users as UsersIcon, LayoutGrid, Sparkles as SparklesIcon
} from 'lucide-react'
import { CandidateForm, ContactForm } from './forms'
import { BrandLogo, BrandMark } from '@/components/brand-logo'
import { useI18n, tr } from './i18n'
import { createPortal } from 'react-dom'

/* ------------------------------------------------------------------ */
/*  Copy bilingue                                                      */
/* ------------------------------------------------------------------ */

const T = {
  nav: {
    trainings: { fr: 'Formations', en: 'Training' },
    method: { fr: 'Méthode', en: 'Method' },
    cruise: { fr: 'Croisière', en: 'Cruise careers' },
    team: { fr: 'Équipe', en: 'Team' },
    contact: { fr: 'Contact', en: 'Contact' },
  },
  cta: {
    talk: { fr: 'Échangeons', en: 'Let’s talk' },
    consult: { fr: 'Consultation gratuite', en: 'Free consultation' },
    candidate: { fr: 'Je suis candidat(e)', en: 'I’m a candidate' },
    learnMore: { fr: 'En savoir plus', en: 'Learn more' },
  },
  hero: {
    kicker: { fr: 'CONSEIL · FORMATION · CARRIÈRES', en: 'CONSULTING · TRAINING · CAREERS' },
    title: {
      fr: 'Des formations sur mesure pour faire progresser vos équipes',
      en: 'Tailor-made training to move your teams forward',
    },
    subtitle: {
      fr: 'Nous aidons les entreprises à améliorer l’expérience client et la productivité, et nous accompagnons les candidats vers une carrière dans l’hôtellerie et les croisières.',
      en: 'We help companies improve customer experience and productivity, and we guide candidates toward a career in hospitality and cruise lines.',
    },
    proof: {
      fr: ['Analyse des besoins gratuite', 'Formation sur site ou à distance', 'Accompagnement jusqu’à l’embarquement'],
      en: ['Free needs analysis', 'On-site or remote training', 'Support through to embarkation'],
    },
    cardTitle: { fr: 'Reach new heights', en: 'Reach new heights' },
    cardList: {
      fr: ['Conseil & diagnostic', 'Formation sur mesure', 'Carrières hôtellerie & croisière'],
      en: ['Consulting & diagnosis', 'Tailor-made training', 'Hospitality & cruise careers'],
    },
  },
  stats: {
    items: {
      fr: [
        { value: '10+', label: 'années d’expertise cumulée' },
        { value: '500+', label: 'professionnels formés' },
        { value: '95%', label: 'de satisfaction des participants' },
        { value: '4', label: 'pays d’intervention' },
      ],
      en: [
        { value: '10+', label: 'years of combined expertise' },
        { value: '500+', label: 'professionals trained' },
        { value: '95%', label: 'participant satisfaction' },
        { value: '4', label: 'countries served' },
      ],
    },
  },
  trainings: {
    eyebrow: { fr: 'Nos expertises', en: 'Our expertise' },
    title: { fr: 'Des compétences qui font la différence', en: 'Skills that make the difference' },
    description: {
      fr: 'Des formations conçues pour accompagner les équipes dans leur quotidien et leurs évolutions.',
      en: 'Training programs designed to support teams in their daily work and their growth.',
    },
    openLabel: { fr: 'Voir le détail', en: 'View details' },
    closeLabel: { fr: 'Fermer', en: 'Close' },
    modulesLabel: { fr: 'Contenu de la formation', en: 'Program content' },
    audienceLabel: { fr: 'Public visé', en: 'Target audience' },
    formatLabel: { fr: 'Format', en: 'Format' },
    durationLabel: { fr: 'Durée indicative', en: 'Indicative duration' },
    benefitsLabel: { fr: 'Bénéfices', en: 'Benefits' },
    cta: { fr: 'Demander un devis', en: 'Request a quote' },
    items: {
      fr: [
        {
          id: 'soft-skills',
          title: 'Compétences et soft skills',
          summary: 'Communication, résolution de conflits, négociation, gestion du temps, coaching.',
          detail: 'Développez les compétences humaines qui font la différence au quotidien : mieux communiquer, désamorcer les tensions, négocier avec impact et gérer son temps avec méthode.',
          modules: ['Communication interpersonnelle', 'Gestion des conflits', 'Négociation', 'Gestion du temps et des priorités', 'Coaching individuel'],
          audience: 'Managers, responsables d’équipe, collaborateurs en contact client',
          format: 'Présentiel, distanciel ou hybride',
          duration: '1 à 3 jours selon le programme',
          benefits: ['Relations de travail apaisées', 'Décisions plus rapides', 'Meilleure coopération interne'],
        },
        {
          id: 'hospitality',
          title: 'Hospitality',
          summary: 'Accueil et réception, restauration, boissons, housekeeping, tourisme, sécurité alimentaire.',
          detail: 'Des standards hôteliers concrets, applicables dès le lendemain, pour élever l’expérience client et sécuriser les opérations.',
          modules: ['Accueil et réception', 'Service en salle et restauration', 'Boissons et bar', 'Housekeeping', 'Tourisme et expérience client', 'Sécurité alimentaire (HACCP)'],
          audience: 'Équipes hôtelières, F&B, réception, housekeeping, candidats croisière',
          format: 'Sur site principalement',
          duration: '2 à 5 jours',
          benefits: ['Expérience client homogène', 'Équipes autonomes', 'Conformité hygiène et sécurité'],
        },
        {
          id: 'leadership',
          title: 'Leadership',
          summary: 'Management, intelligence émotionnelle, gestion du changement, leadership agile, gestion de projet.',
          detail: 'Faites grandir vos managers : posture, feedback, gestion des priorités et conduite du changement.',
          modules: ['Posture managériale', 'Intelligence émotionnelle', 'Conduite du changement', 'Leadership agile', 'Gestion de projet'],
          audience: 'Managers, futurs managers, chefs d’équipe',
          format: 'Présentiel ou hybride',
          duration: '2 à 4 jours',
          benefits: ['Managers plus confiants', 'Équipes plus engagées', 'Projets mieux pilotés'],
        },
        {
          id: 'compliance',
          title: 'Conformité',
          summary: 'Éthique, lutte contre le harcèlement, santé et sécurité, protection des données clients.',
          detail: 'Mettez vos équipes en conformité avec les exigences légales et éthiques, tout en préservant un climat de travail sain.',
          modules: ['Éthique et déontologie', 'Lutte contre le harcèlement', 'Santé et sécurité au travail', 'Protection des données clients (RGPD)'],
          audience: 'Tous collaborateurs, managers, RH',
          format: 'Présentiel ou e-learning',
          duration: '½ journée à 2 jours',
          benefits: ['Réduction des risques', 'Climat social apaisé', 'Traçabilité et preuves de conformité'],
        },
        {
          id: 'hr',
          title: 'Ressources humaines',
          summary: 'Recrutement, gestion des talents, indicateurs RH, RH digitale, IA pour les RH.',
          detail: 'Structurez vos pratiques RH et outillez vos équipes pour attirer, développer et fidéliser les talents.',
          modules: ['Recrutement et marque employeur', 'Gestion des talents et carrières', 'Indicateurs RH', 'RH digitale', 'IA appliquée aux RH'],
          audience: 'RH, managers, directions',
          format: 'Présentiel, distanciel ou hybride',
          duration: '1 à 3 jours',
          benefits: ['Processus RH plus efficaces', 'Décisions basées sur les données', 'Talent retention renforcée'],
        },
        {
          id: 'custom',
          title: 'Formations sur mesure',
          summary: 'Programmes d’équipe, d’intégration et de montée en compétences.',
          detail: 'Un programme construit avec vous, autour de vos objectifs, votre secteur et votre culture d’entreprise.',
          modules: ['Ateliers sur mesure', 'Programme d’intégration (onboarding)', 'Montée en compétences collectives', 'Coaching d’équipe'],
          audience: 'Équipes complètes, directions, comités de direction',
          format: 'Sur mesure, présentiel ou distanciel',
          duration: 'À définir selon le besoin',
          benefits: ['Contenu 100 % aligné sur vos enjeux', 'Engagement des équipes', 'Résultats mesurables'],
        },
      ],
      en: [
        {
          id: 'soft-skills',
          title: 'Soft skills & interpersonal',
          summary: 'Communication, conflict resolution, negotiation, time management, coaching.',
          detail: 'Build the human skills that make the difference daily: communicate better, defuse tension, negotiate with impact and manage time with method.',
          modules: ['Interpersonal communication', 'Conflict management', 'Negotiation', 'Time & priority management', 'Individual coaching'],
          audience: 'Managers, team leads, customer-facing staff',
          format: 'On-site, remote or hybrid',
          duration: '1 to 3 days depending on the program',
          benefits: ['Healthier working relationships', 'Faster decisions', 'Better cross-team collaboration'],
        },
        {
          id: 'hospitality',
          title: 'Hospitality',
          summary: 'Front office & reception, F&B, beverages, housekeeping, tourism, food safety.',
          detail: 'Concrete hospitality standards, ready to apply the next day, to elevate the guest experience and secure operations.',
          modules: ['Front office & reception', 'F&B service', 'Beverages & bar', 'Housekeeping', 'Tourism & guest experience', 'Food safety (HACCP)'],
          audience: 'Hotel teams, F&B, front office, housekeeping, cruise candidates',
          format: 'Mainly on-site',
          duration: '2 to 5 days',
          benefits: ['Consistent guest experience', 'Autonomous teams', 'Health & safety compliance'],
        },
        {
          id: 'leadership',
          title: 'Leadership',
          summary: 'Management, emotional intelligence, change management, agile leadership, project management.',
          detail: 'Grow your managers: posture, feedback, priority management and change leadership.',
          modules: ['Managerial posture', 'Emotional intelligence', 'Leading change', 'Agile leadership', 'Project management'],
          audience: 'Managers, future managers, team leads',
          format: 'On-site or hybrid',
          duration: '2 to 4 days',
          benefits: ['More confident managers', 'More engaged teams', 'Better-run projects'],
        },
        {
          id: 'compliance',
          title: 'Compliance',
          summary: 'Ethics, anti-harassment, health & safety, customer data protection.',
          detail: 'Bring your teams into legal and ethical compliance while preserving a healthy workplace.',
          modules: ['Ethics & code of conduct', 'Anti-harassment', 'Workplace health & safety', 'Customer data protection (GDPR)'],
          audience: 'All employees, managers, HR',
          format: 'On-site or e-learning',
          duration: 'Half a day to 2 days',
          benefits: ['Reduced risk', 'Healthier workplace climate', 'Traceable compliance evidence'],
        },
        {
          id: 'hr',
          title: 'Human Resources',
          summary: 'Recruiting, talent management, HR metrics, digital HR, AI for HR.',
          detail: 'Structure your HR practices and equip your teams to attract, develop and retain talent.',
          modules: ['Recruiting & employer branding', 'Talent & career management', 'HR metrics', 'Digital HR', 'AI applied to HR'],
          audience: 'HR teams, managers, leadership',
          format: 'On-site, remote or hybrid',
          duration: '1 to 3 days',
          benefits: ['More efficient HR processes', 'Data-driven decisions', 'Stronger talent retention'],
        },
        {
          id: 'custom',
          title: 'Custom programs',
          summary: 'Team, onboarding and upskilling programs built around your needs.',
          detail: 'A program co-built with you around your goals, industry and company culture.',
          modules: ['Custom workshops', 'Onboarding program', 'Team upskilling', 'Team coaching'],
          audience: 'Whole teams, leadership, executive committees',
          format: 'Tailor-made, on-site or remote',
          duration: 'To be defined based on need',
          benefits: ['100% aligned content', 'Higher team engagement', 'Measurable results'],
        },
      ],
    },
  },
  method: {
    eyebrow: { fr: 'Une démarche claire', en: 'A clear approach' },
    title: { fr: 'De votre besoin à la progression', en: 'From your need to real progress' },
    description: {
      fr: 'Un accompagnement structuré, avec des échanges réguliers à chaque étape.',
      en: 'A structured engagement, with regular check-ins at every stage.',
    },
    steps: {
      fr: [
        ['01', 'Analyse des besoins', 'Nous échangeons avec vous pour comprendre vos objectifs et priorités.'],
        ['02', 'Mise en œuvre', 'Une approche agile, avec des points d’étape réguliers.'],
        ['03', 'Formation', 'Sur site ou à distance, selon les besoins de vos équipes.'],
        ['04', 'Suivi', 'Un suivi des résultats pour accompagner la progression.'],
      ],
      en: [
        ['01', 'Needs analysis', 'We talk with you to understand your goals and priorities.'],
        ['02', 'Implementation', 'An agile approach with regular milestone reviews.'],
        ['03', 'Training', 'On-site or remote, according to your teams’ needs.'],
        ['04', 'Follow-up', 'Results tracking to support continuous progress.'],
      ],
    },
  },
  why: {
    eyebrow: { fr: 'Pourquoi nous existons', en: 'Why we exist' },
    title: { fr: 'Aider les entreprises et les professionnels à mieux performer', en: 'Helping companies and professionals perform better' },
    body: {
      fr: 'Innovate Insights Consulting aide les entreprises à améliorer l’expérience client et la productivité, et accompagne les candidats vers des carrières réussies dans l’hôtellerie et les croisières — avec une formation pour réussir à bord.',
      en: 'Innovate Insights Consulting helps companies improve customer experience and productivity, and guides candidates toward successful careers in hospitality and cruise lines — including training to succeed on board.',
    },
    points: {
      fr: ['Diagnostic précis de vos enjeux', 'Programmes actionnables et mesurables', 'Accompagnement humain et de proximité'],
      en: ['A precise diagnosis of your challenges', 'Actionable, measurable programs', 'A human, hands-on partnership'],
    },
  },
  cruise: {
    eyebrow: { fr: 'Une nouvelle étape professionnelle', en: 'Your next career chapter' },
    title: { fr: 'Recrutement et intégration croisière', en: 'Cruise recruitment & onboarding' },
    body: {
      fr: 'Nous mettons en relation des candidats avec des compagnies de croisière et des groupes hôteliers, de la candidature jusqu’à l’embarquement, avec une formation pour réussir à bord.',
      en: 'We connect candidates with cruise lines and hotel groups — from application to embarkation, with training to succeed on board.',
    },
    asideTitle: { fr: 'Votre parcours commence ici', en: 'Your journey starts here' },
    asideBody: { fr: 'Présentez-nous votre expérience et vos envies.', en: 'Tell us about your experience and ambitions.' },
    formEyebrow: { fr: 'Candidature', en: 'Application' },
    formTitle: { fr: 'Rejoignez le voyage', en: 'Join the journey' },
    formHint: { fr: 'Les champs marqués d’un astérisque sont obligatoires.', en: 'Fields marked with an asterisk are required.' },
  },
  team: {
    eyebrow: { fr: 'Nos consultants', en: 'Our consultants' },
    title: { fr: 'Un accompagnement humain et engagé', en: 'A human, committed partnership' },
    description: {
      fr: 'Des expertises complémentaires au service de la progression des équipes et des candidats.',
      en: 'Complementary expertise dedicated to the growth of teams and candidates.',
    },
    role: { fr: 'Consultant', en: 'Consultant' },
    contactCta: { fr: 'Échanger avec', en: 'Talk with' },
    people: {
      fr: [
        {
          name: 'Hatem Marzouki',
          role: 'Formateur et coach en hospitality',
          specialty: 'Spécialiste restauration et boissons',
          initials: 'HM',
          tone: 'avatar-blue',
          tags: ['Hospitality', 'F&B', 'Coaching'],
          phone: '+216 54 716 442',
          phoneHref: 'tel:+21654716442',
          email: 'innovateinsightsreach@gmail.com',
        },
        {
          name: 'Mohamed Boukadida',
          role: 'Responsable formation et développement certifié',
          specialty: 'Spécialiste développement des talents et RH',
          initials: 'MB',
          tone: 'avatar-teal',
          tags: ['Talent', 'RH', 'Certifié'],
          phone: '+974 50 528 231',
          phoneHref: 'tel:+97450528231',
          email: 'innovateinsightsreach@gmail.com',
        },
      ],
      en: [
        {
          name: 'Hatem Marzouki',
          role: 'Hospitality trainer & coach',
          specialty: 'F&B and beverage specialist',
          initials: 'HM',
          tone: 'avatar-blue',
          tags: ['Hospitality', 'F&B', 'Coaching'],
          phone: '+216 54 716 442',
          phoneHref: 'tel:+21654716442',
          email: 'innovateinsightsreach@gmail.com',
        },
        {
          name: 'Mohamed Boukadida',
          role: 'Certified training & development manager',
          specialty: 'Talent development & HR specialist',
          initials: 'MB',
          tone: 'avatar-teal',
          tags: ['Talent', 'HR', 'Certified'],
          phone: '+974 50 528 231',
          phoneHref: 'tel:+97450528231',
          email: 'innovateinsightsreach@gmail.com',
        },
      ],
    },
  },
  testimonials: {
    eyebrow: { fr: 'Ils nous font confiance', en: 'Trusted by teams' },
    title: { fr: 'Ce que disent nos clients', en: 'What our clients say' },
    items: {
      fr: [
        { quote: 'Une formation concrète, immédiatement utile à nos équipes de salle.', author: 'Directrice F&B', company: 'Groupe hôtelier — Tunis' },
        { quote: 'Un accompagnement très humain, qui a transformé notre accueil client.', author: 'Responsable expérience client', company: 'Hôtel 5★ — Doha' },
        { quote: 'Du diagnostic à l’embarquement, le parcours a été fluide et professionnel.', author: 'Candidat intégré', company: 'Compagnie de croisière' },
      ],
      en: [
        { quote: 'Hands-on training, immediately useful for our F&B teams.', author: 'F&B Director', company: 'Hotel group — Tunis' },
        { quote: 'A very human approach that transformed our guest experience.', author: 'Guest Experience Manager', company: '5★ Hotel — Doha' },
        { quote: 'From diagnosis to embarkation, the journey was smooth and professional.', author: 'Placed candidate', company: 'Cruise line' },
      ],
    },
  },
  faq: {
    eyebrow: { fr: 'Questions fréquentes', en: 'FAQ' },
    title: { fr: 'Vous avez une question ?', en: 'Have a question?' },
    items: {
      fr: [
        ['Comment se déroule la première consultation ?', 'Un échange gratuit de 30 minutes pour comprendre vos objectifs et vous proposer une première piste de formation.'],
        ['Les formations sont-elles disponibles à distance ?', 'Oui. Nous proposons des formats présentiel, distanciel et hybrides, adaptés à vos contraintes.'],
        ['Comment fonctionne le recrutement croisière ?', 'Nous vous accompagnons du dossier de candidature jusqu’à l’embarquement, avec une préparation ciblée.'],
        ['Puis-je avoir un programme sur mesure ?', 'Bien sûr. Chaque programme est construit autour de vos besoins, votre secteur et votre niveau.'],
      ],
      en: [
        ['How does the first consultation work?', 'A free 30-minute conversation to understand your goals and propose a first training direction.'],
        ['Are training programs available remotely?', 'Yes. We offer on-site, remote and hybrid formats tailored to your constraints.'],
        ['How does cruise recruitment work?', 'We support you from application to embarkation, with targeted preparation.'],
        ['Can I get a custom program?', 'Of course. Every program is built around your needs, industry and level.'],
      ],
    },
  },
  contact: {
    eyebrow: { fr: 'Faisons le point', en: 'Let’s connect' },
    title: { fr: 'Parlons de votre projet', en: 'Let’s talk about your project' },
    body: {
      fr: 'La première analyse de vos besoins en formation est gratuite. Dites-nous ce que vous souhaitez faire évoluer.',
      en: 'The first analysis of your training needs is free. Tell us what you want to improve.',
    },
    write: { fr: 'Écrivez-nous', en: 'Write to us' },
    direct: { fr: 'Échangeons directement', en: 'Talk to us directly' },
  },
  ctaBand: {
    title: { fr: 'Prêt à faire progresser vos équipes ?', en: 'Ready to move your teams forward?' },
    body: { fr: 'Réservez votre consultation gratuite dès aujourd’hui.', en: 'Book your free consultation today.' },
    action: { fr: 'Consultation gratuite', en: 'Free consultation' },
  },
  footer: {
    tagline: { fr: 'Reach new heights', en: 'Reach new heights' },
    about: {
      fr: 'Formation, conseil et accompagnement des candidats vers les métiers de l’hospitalité et des croisières.',
      en: 'Training, consulting and guidance for candidates into hospitality and cruise careers.',
    },
    contact: { fr: 'Contact', en: 'Contact' },
    explore: { fr: 'Explorer', en: 'Explore' },
    trainings: { fr: 'Nos formations', en: 'Our training' },
    cruise: { fr: 'Candidature croisière', en: 'Cruise application' },
    privacy: { fr: 'Politique de confidentialité', en: 'Privacy policy' },
    rights: { fr: 'Tous droits réservés.', en: 'All rights reserved.' },
  },
} as const

/* ------------------------------------------------------------------ */
/*  Header                                                             */
/* ------------------------------------------------------------------ */

export function Header() {
  const [open, setOpen] = useState(false)
  const { lang, toggle } = useI18n()
  const links: [string, string][] = [
    [tr(lang, T.nav.trainings), '#formations'],
    [tr(lang, T.nav.method), '#methode'],
    [tr(lang, T.nav.cruise), '#croisiere'],
    [tr(lang, T.nav.team), '#equipe'],
    [tr(lang, T.nav.contact), '#contact'],
  ]

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const handler = () => {
      if (mq.matches) setOpen(false)
    }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const toggleTheme = () => {
    const root = document.documentElement
    const dark =
      root.classList.contains('dark') ||
      (!root.classList.contains('light') &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)
    root.classList.toggle('dark', !dark)
    root.classList.toggle('light', dark)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="section-wrap flex h-[72px] items-center justify-between gap-3 sm:h-[80px] lg:h-[88px]">
        <a
          href="#accueil"
          className="brand-lockup"
          aria-label="Innovate Insights Consulting — Home"
        >
          <BrandMark className="brand-logo sm:hidden" />
          <BrandLogo className="brand-logo hidden sm:block" />
        </a>

        <nav
          aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'}
          className="nav-pill"
        >
          {links.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            className="header-icon header-lang"
            aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
            title={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>

          <button
            type="button"
            className="header-icon hidden sm:grid"
            aria-label={
              lang === 'fr'
                ? 'Basculer entre thème clair et sombre'
                : 'Toggle light and dark theme'
            }
            onClick={toggleTheme}
          >
            <Sun aria-hidden="true" className="size-4" />
          </button>

          <a href="#contact" className="header-cta hidden md:inline-flex">
            {tr(lang, T.cta.talk)}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>

          {/* Hamburger : visible uniquement sous 768px */}
          {/* Hamburger : uniquement sous 768px (contrôlé par CSS, pas par Tailwind) */}
<button
  type="button"
  className="header-icon header-hamburger"
  aria-label={
    open
      ? lang === 'fr'
        ? 'Fermer le menu'
        : 'Close menu'
      : lang === 'fr'
        ? 'Ouvrir le menu'
        : 'Open menu'
  }
  aria-expanded={open}
  aria-controls="mobile-nav"
  onClick={() => setOpen(!open)}
>
  {open ? <X className="size-5" /> : <Menu className="size-5" />}
</button>
        </div>
      </div>

      {open && (
  <nav
    id="mobile-nav"
    aria-label={lang === 'fr' ? 'Navigation mobile' : 'Mobile navigation'}
    className="border-t border-border bg-background header-mobile-nav"
  >
    <div className="section-wrap flex max-h-[calc(100dvh-72px)] flex-col gap-1 overflow-y-auto py-4">
      {links.map(([label, href]) => (
        <a
          key={label}
          href={href}
          onClick={() => setOpen(false)}
          className="rounded-xl px-3 py-3 text-[15px] font-semibold text-foreground/85 transition-colors hover:bg-muted hover:text-foreground"
        >
          {label}
        </a>
      ))}
      <div className="mt-2 flex items-center gap-2">
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="button-primary flex-1"
        >
          {tr(lang, T.cta.talk)}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
        <button
          type="button"
          className="header-icon sm:hidden"
          aria-label={
            lang === 'fr'
              ? 'Basculer entre thème clair et sombre'
              : 'Toggle light and dark theme'
          }
          onClick={toggleTheme}
        >
          <Sun aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  </nav>
)}
    </header>
  )
}

/* ------------------------------------------------------------------ */
/*  Heading                                                            */
/* ------------------------------------------------------------------ */

function SectionHeading({
  eyebrow, title, description, light = false, center = false,
}: {
  eyebrow: string
  title: string
  description?: string
  light?: boolean
  center?: boolean
}) {
  return (
    <div className={`mb-12 max-w-2xl ${light ? 'text-white' : ''} ${center ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title text-balance">{title}</h2>
      {description && (
        <p className={`mt-4 max-w-xl leading-relaxed ${light ? 'text-white/75' : 'text-muted-foreground'} ${center ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

const heroIcons = [Compass, GraduationCap, Plane]

export function Hero() {
  const { lang } = useI18n()

  return (
    <section id="accueil" className="hero-band">
      {/* Vidéo de fond */}
      <div className="hero-video" aria-hidden="true">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/hero-bg-light.jpg"
        >
          <source src="/hero-bg-light.mp4" type="video/mp4" />
        </video>
        <noscript>
          <img src="/hero-bg-light.jpg" alt="" />
        </noscript>
      </div>

      <div className="section-wrap hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="hero-kicker-dot" />
            {tr(lang, T.hero.kicker)}
          </div>

          <h1 className="hero-title text-balance">
            {lang === 'fr' ? (
              <>
                Des formations <span>sur mesure</span> pour faire progresser vos équipes
              </>
            ) : (
              <>
                <span>Tailor-made</span> training to move your teams forward
              </>
            )}
          </h1>

          <p className="hero-subtitle">{tr(lang, T.hero.subtitle)}</p>

          <div className="hero-actions">
            <a className="hero-btn-primary" href="#contact">
              {tr(lang, T.cta.consult)} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a className="hero-btn-ghost" href="#croisiere">
              {tr(lang, T.cta.candidate)} <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>

          <ul className="hero-proof">
            {tr(lang, T.hero.proof).map((item) => (
              <li key={item}>
                <Check className="size-4" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden justify-self-end lg:block">
          <div className="hero-card" aria-hidden="true">
            <div className="hero-card-inner">
              <BrandLogo className="hero-card-logo" />
              <p className="hero-card-title">{tr(lang, T.hero.cardTitle)}</p>
              <p className="hero-card-baseline">REACH NEW HEIGHTS</p>
              <ul className="hero-card-list">
                {tr(lang, T.hero.cardList).map((item, i) => {
                  const Icon = heroIcons[i]
                  return (
                    <li key={item}>
                      <Icon className="size-4" aria-hidden="true" />
                      {item}
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="hero-card-bar" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Stats band                                                         */
/* ------------------------------------------------------------------ */

export function StatsBand() {
  const { lang } = useI18n()
  const items = tr(lang, T.stats.items)
  return (
    <section className="stat-band">
      <div className="section-wrap grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
        {items.map((s) => (
          <div key={s.label} className="text-center">
            <p className="stat-value">{s.value}</p>
            <p className="stat-label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Trainings                                                          */
/* ------------------------------------------------------------------ */

const trainingIcons = [MessageCircle, Hotel, Users, ShieldCheck, BriefcaseBusiness, Sparkles]

export function TrainingSection() {
  const { lang } = useI18n()
  const items = tr(lang, T.trainings.items)
  const [activeId, setActiveId] = useState<string | null>(null)
  const active = items.find((i) => i.id === activeId) ?? null
  const lastTrigger = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)

  /* Échap ferme, focus trap, retour du focus */
  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveId(null)
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => panelRef.current?.focus())
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lastTrigger.current?.focus()
    }
  }, [active])

  const open = (id: string, trigger: HTMLButtonElement) => {
    lastTrigger.current = trigger
    setActiveId(id)
  }

  return (
    <section id="formations" className="section-pad">
      <div className="section-wrap">
        <SectionHeading
          eyebrow={tr(lang, T.trainings.eyebrow)}
          title={tr(lang, T.trainings.title)}
          description={tr(lang, T.trainings.description)}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = trainingIcons[i]
            return (
              <button
                type="button"
                key={item.id}
                onClick={(e) => open(item.id, e.currentTarget)}
                className="training-card group text-left focus-visible:outline-none"
                aria-haspopup="dialog"
                aria-expanded={activeId === item.id}
              >
                <div className="flex items-start justify-between">
                  <span className={`service-icon ${i % 2 ? 'service-icon-accent' : ''}`}>
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[var(--brand-blue)] opacity-70 transition-opacity group-hover:opacity-100">
                  <span>{tr(lang, T.trainings.openLabel)}</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Fiche détaillée : drawer (desktop) / plein écran (mobile) */}
      {active &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-stretch justify-end bg-[#06173a]/60 backdrop-blur-sm sm:items-center sm:justify-center"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveId(null)
            }}
            role="presentation"
          >
            <div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-detail-title"
              tabIndex={-1}
              className="service-detail relative flex h-full w-full max-w-md flex-col overflow-y-auto bg-background shadow-2xl outline-none sm:h-auto sm:max-h-[88vh] sm:rounded-2xl"
            >
              {/* Bandeau haut avec couleur */}
              <div className="relative bg-gradient-to-br from-[var(--brand-navy)] to-[var(--brand-blue)] px-6 pb-8 pt-6 text-white">
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  className="absolute right-4 top-4 grid size-9 place-items-center rounded-lg bg-white/15 text-white transition-colors hover:bg-white/25"
                  aria-label={tr(lang, T.trainings.closeLabel)}
                >
                  <CloseIcon className="size-4" aria-hidden="true" />
                </button>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[.14em] text-white/85">
                  {tr(lang, T.trainings.eyebrow)}
                </span>
                <h3 id="service-detail-title" className="mt-4 text-2xl font-semibold tracking-tight">
                  {active.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{active.detail}</p>
              </div>

              <div className="flex-1 px-6 py-6">
                {/* Modules */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.14em] text-[var(--brand-teal)]">
                    {tr(lang, T.trainings.modulesLabel)}
                  </p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {active.modules.map((m) => (
                      <li key={m} className="flex items-start gap-2 text-sm leading-relaxed">
                        <Check className="mt-0.5 size-4 shrink-0 text-[var(--brand-teal)]" aria-hidden="true" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Meta infos */}
                <dl className="mt-6 grid gap-3 rounded-xl border border-border bg-muted/60 p-4 text-sm">
                  <div className="flex items-start gap-3">
                    <UsersIcon className="mt-0.5 size-4 shrink-0 text-[var(--brand-blue)]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-muted-foreground">{tr(lang, T.trainings.audienceLabel)}</dt>
                      <dd className="mt-0.5 font-medium">{active.audience}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <LayoutGrid className="mt-0.5 size-4 shrink-0 text-[var(--brand-blue)]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-muted-foreground">{tr(lang, T.trainings.formatLabel)}</dt>
                      <dd className="mt-0.5 font-medium">{active.format}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 size-4 shrink-0 text-[var(--brand-blue)]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-muted-foreground">{tr(lang, T.trainings.durationLabel)}</dt>
                      <dd className="mt-0.5 font-medium">{active.duration}</dd>
                    </div>
                  </div>
                </dl>

                {/* Bénéfices */}
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-[.14em] text-[var(--brand-teal)]">
                    {tr(lang, T.trainings.benefitsLabel)}
                  </p>
                  <ul className="mt-3 grid gap-2">
                    {active.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm">
                        <SparklesIcon className="size-4 shrink-0 text-[var(--brand-orange)]" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer action */}
              <div className="sticky bottom-0 flex gap-2 border-t border-border bg-background px-6 py-4">
                <a
                  href="#contact"
                  onClick={() => setActiveId(null)}
                  className="button-primary flex-1"
                >
                  {tr(lang, T.trainings.cta)} <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-border px-4 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted"
                >
                  {tr(lang, T.trainings.closeLabel)}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Why we exist                                                       */
/* ------------------------------------------------------------------ */

export function WhySection() {
  const { lang } = useI18n()
  return (
    <section className="section-pad">
      <div className="section-wrap grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow={tr(lang, T.why.eyebrow)}
            title={tr(lang, T.why.title)}
            description={tr(lang, T.why.body)}
          />
          <ul className="mt-2 flex flex-col gap-3">
            {tr(lang, T.why.points).map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm font-medium">
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-[var(--brand-teal)]"
                  aria-hidden="true"
                />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="rounded-[1.5rem] border border-border bg-[var(--muted)] p-8">
            <div className="flex flex-wrap items-center justify-between gap-6">
              {[Award, BadgeCheck, HeartHandshake, Building2].map((Icon, i) => (
                <div
                  key={i}
                  className="grid size-14 place-items-center rounded-2xl bg-background text-[var(--brand-blue)] shadow-sm"
                >
                  <Icon className="size-6" aria-hidden="true" />
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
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

/* ------------------------------------------------------------------ */
/*  Method                                                             */
/* ------------------------------------------------------------------ */

export function MethodSection() {
  const { lang } = useI18n()
  const steps = tr(lang, T.method.steps)
  return (
    <section id="methode" className="section-pad bg-muted/55">
      <div className="section-wrap">
        <SectionHeading
          eyebrow={tr(lang, T.method.eyebrow)}
          title={tr(lang, T.method.title)}
          description={tr(lang, T.method.description)}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([number, title, description]) => (
            <article key={number} className="method-card">
              <span className="method-number">{number}</span>
              <h3 className="mt-7 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              <span className="method-line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Cruise                                                             */
/* ------------------------------------------------------------------ */

export function CruiseSection() {
  const { lang } = useI18n()
  return (
    <section id="croisiere" className="section-pad">
      <div className="section-wrap">
        <div className="cruise-panel">
          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="flex flex-col justify-between">
              <div>
                <p className="eyebrow">{tr(lang, T.cruise.eyebrow)}</p>
                <h2 className="section-title text-balance">{tr(lang, T.cruise.title)}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{tr(lang, T.cruise.body)}</p>
              </div>
              <div className="mt-8 rounded-xl bg-background/70 p-5 ring-1 ring-border">
                <div className="flex items-center gap-3">
                  <span className="service-icon service-icon-accent">
                    <LangIcon className="size-5" />
                  </span>
                  <div>
                    <p className="font-semibold">{tr(lang, T.cruise.asideTitle)}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{tr(lang, T.cruise.asideBody)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
              <div className="mb-7">
                <span className="eyebrow">{tr(lang, T.cruise.formEyebrow)}</span>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  {tr(lang, T.cruise.formTitle)}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{tr(lang, T.cruise.formHint)}</p>
              </div>
              <CandidateForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Team                                                               */
/* ------------------------------------------------------------------ */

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
          {people.map((person) => (
            <article
              key={person.name}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--brand-sky)_45%,var(--border))] hover:shadow-[0_22px_50px_rgb(10_42_102_/_10%)] sm:p-7"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1 ${
                  person.tone === 'avatar-teal'
                    ? 'bg-gradient-to-r from-[var(--brand-teal)] to-[var(--brand-sky)]'
                    : 'bg-gradient-to-r from-[var(--brand-navy)] to-[var(--brand-sky)]'
                }`}
              />

              <div className="flex items-start gap-4">
                <div className={`consultant-avatar ${person.tone}`} aria-hidden="true">
                  {person.initials}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[var(--brand-blue)]">
                    {tr(lang, T.team.role)}
                  </p>
                  <h3 className="mt-1 truncate text-xl font-semibold tracking-tight">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-sm leading-snug text-muted-foreground">
                    {person.role}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {person.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Check className="size-4 shrink-0 text-[var(--brand-teal)]" aria-hidden="true" />
                  {person.specialty}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={person.phoneHref}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-[var(--brand-navy)] transition-colors hover:bg-muted dark:text-foreground"
                    aria-label={`${tr(lang, T.team.contactCta)} ${person.name}`}
                  >
                    <PhoneCall className="size-3.5" aria-hidden="true" />
                    {tr(lang, T.team.contactCta)}
                  </a>
                  <a
                    href={`mailto:${person.email}`}
                    className="grid size-9 place-items-center rounded-lg border border-border text-[var(--brand-blue)] transition-colors hover:bg-muted"
                    aria-label={`Email ${person.name}`}
                  >
                    <Mail className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Testimonials                                                       */
/* ------------------------------------------------------------------ */

export function TestimonialsSection() {
  const { lang } = useI18n()
  return (
    <section className="section-pad">
      <div className="section-wrap">
        <SectionHeading
          center
          eyebrow={tr(lang, T.testimonials.eyebrow)}
          title={tr(lang, T.testimonials.title)}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {tr(lang, T.testimonials.items).map((t) => (
            <figure key={t.author} className="quote-card">
              <div className="flex gap-1 text-[var(--brand-orange)]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 border-t border-border pt-4 text-xs">
                <strong className="block text-sm">{t.author}</strong>
                <span className="text-muted-foreground">{t.company}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */

export function FaqSection() {
  const { lang } = useI18n()
  return (
    <section className="section-pad bg-muted/55">
      <div className="section-wrap max-w-3xl">
        <SectionHeading center eyebrow={tr(lang, T.faq.eyebrow)} title={tr(lang, T.faq.title)} />
        <div className="flex flex-col gap-3">
          {tr(lang, T.faq.items).map(([q, a]) => (
            <details key={q} className="faq-item">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Contact                                                            */
/* ------------------------------------------------------------------ */

export function ContactSection() {
  const { lang } = useI18n()
  return (
    <section id="contact" className="section-pad">
      <div className="section-wrap">
        <div className="contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">{tr(lang, T.contact.eyebrow)}</p>
            <h2 className="section-title text-balance">{tr(lang, T.contact.title)}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{tr(lang, T.contact.body)}</p>
            <div className="mt-8 flex flex-col gap-5">
              <a className="contact-detail flex items-center gap-4" href="mailto:innovateinsightsreach@gmail.com">
                <span className="detail-icon">
                  <MessageCircle className="size-5" />
                </span>
                <span className="min-w-0">
                  <small className="block text-xs text-muted-foreground">
                    {tr(lang, T.contact.write)}
                  </small>
                  <strong className="block break-words text-sm font-semibold">
                    innovateinsightsreach@gmail.com
                  </strong>
                </span>
              </a>
              <div className="contact-detail flex items-center gap-4">
                <span className="detail-icon">
                  <Users className="size-5" />
                </span>
                <span className="min-w-0">
                  <small className="block text-xs text-muted-foreground">
                    {tr(lang, T.contact.direct)}
                  </small>
                  <strong className="block text-sm font-semibold">
                    Hatem · +216 54 716 442
                    <br />
                    Mohamed · +974 50 528 231
                  </strong>
                </span>
              </div>
            </div>
          </div>
          <div className="contact-form-card">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  CTA band                                                           */
/* ------------------------------------------------------------------ */

export function CtaBand() {
  const { lang } = useI18n()
  return (
    <section className="section-pad pt-0">
      <div className="section-wrap">
        <div className="cta-band">
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {tr(lang, T.ctaBand.title)}
              </h2>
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

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

export function Footer() {
  const { lang } = useI18n()
  return (
    <footer className="site-footer">
      <div className="section-wrap">
        <div className="grid gap-10 border-b border-white/10 py-14 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <a href="#accueil" className="flex items-center gap-3 text-white">
              <BrandLogo className="brand-logo-footer h-12 w-auto" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {tr(lang, T.footer.about)}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="footer-badge">Hospitality</span>
              <span className="footer-badge">Cruise lines</span>
              <span className="footer-badge">Leadership</span>
            </div>
          </div>
          <div>
            <h3 className="footer-heading">{tr(lang, T.footer.contact)}</h3>
            <a className="footer-link" href="tel:+21654716442">
              Hatem · +216 54 716 442
            </a>
            <a className="footer-link" href="tel:+97450528231">
              Mohamed · +974 50 528 231
            </a>
            <a className="footer-link" href="mailto:innovateinsightsreach@gmail.com">
              innovateinsightsreach@gmail.com
            </a>
          </div>
          <div>
            <h3 className="footer-heading">{tr(lang, T.footer.explore)}</h3>
            <a className="footer-link" href="#formations">
              {tr(lang, T.footer.trainings)}
            </a>
            <a className="footer-link" href="#croisiere">
              {tr(lang, T.footer.cruise)}
            </a>
            <Link className="footer-link" href="/confidentialite">
              {tr(lang, T.footer.privacy)}
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} Innovate Insights Consulting.{' '}
            {tr(lang, T.footer.rights)}
          </span>
          <span className="tracking-[.18em] text-white/40">REACH NEW HEIGHTS</span>
        </div>
      </div>
    </footer>
  )
}