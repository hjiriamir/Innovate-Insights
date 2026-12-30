'use client'

import { useEffect, useState, useRef, useMemo } from 'react'
import {
  ArrowRight, BriefcaseBusiness, Check, ChevronDown, Clock, Filter, Hotel,
  LayoutGrid, List as ListIcon, MessageCircle, Rocket, Search, ShieldCheck,
  SlidersHorizontal, Sparkles, Sparkles as SparklesIcon, TrendingUp, Users,
  UsersRound, Users as UsersIcon, X as CloseIcon, X
} from 'lucide-react'
import { useI18n, tr } from '../app/i18n'
import { createPortal } from 'react-dom'

/* ------------------------------------------------------------------ */
/*  Copy bilingue — services                                           */
/* ------------------------------------------------------------------ */

export const TServices = {
  eyebrow: { fr: 'Nos expertises', en: 'Our expertise' },
  title: { fr: 'Des compétences qui font la différence', en: 'Skills that make the difference' },
  description: {
    fr: 'Des formations conçues pour accompagner les équipes dans leur quotidien et leurs évolutions.',
    en: 'Training programs designed to support teams in their daily work and their growth.',
  },
  openLabel: { fr: 'Voir le détail', en: 'View details' },
  closeLabel: { fr: 'Fermer', en: 'Close' },
  allFilter: { fr: 'Toutes', en: 'All' },
  filterLabel: { fr: 'Filtrer par catégorie', en: 'Filter by category' },
  searchLabel: { fr: 'Rechercher une formation', en: 'Search training' },
  searchPlaceholder: { fr: 'Rechercher un thème, un mot-clé…', en: 'Search a topic, a keyword…' },
  clearSearch: { fr: 'Effacer la recherche', en: 'Clear search' },
  resultsLabel: { fr: 'formation(s) affichée(s)', en: 'program(s) shown' },
  topicsLabel: { fr: 'Thèmes couverts', en: 'Topics covered' },
  topicsCount: { fr: 'thèmes', en: 'topics' },
  audienceLabel: { fr: 'Public visé', en: 'Target audience' },
  formatLabel: { fr: 'Format', en: 'Format' },
  durationLabel: { fr: 'Durée indicative', en: 'Indicative duration' },
  benefitsLabel: { fr: 'Bénéfices', en: 'Benefits' },
  cta: { fr: 'Demander un devis', en: 'Request a quote' },
  emptyFilter: { fr: 'Aucune formation ne correspond à votre recherche.', en: 'No training matches your search.' },
  resetFilters: { fr: 'Réinitialiser', en: 'Reset' },
  viewGrid: { fr: 'Grille', en: 'Grid' },
  viewList: { fr: 'Liste', en: 'List' },
  viewLabel: { fr: 'Mode d’affichage', en: 'Display mode' },
  quickLabel: { fr: 'Recherches rapides', en: 'Quick searches' },
  filtersToggle: { fr: 'Filtres', en: 'Filters' },
  filtersToggleClose: { fr: 'Masquer les filtres', en: 'Hide filters' },
  showAllTopics: { fr: 'Tout afficher', en: 'Show all' },
  showLessTopics: { fr: 'Réduire', en: 'Show less' },
  items: {
    fr: [
      {
        id: 'soft-skills',
        category: 'people',
        categoryLabel: 'Compétences humaines',
        title: 'Compétences et soft skills',
        summary: 'Communication, résolution de conflits, négociation, gestion du temps, coaching.',
        detail: 'Développez les compétences humaines qui font la différence au quotidien : mieux communiquer, désamorcer les tensions, négocier avec impact et gérer son temps avec méthode.',
        image: '/images/soft-skills.png',
        imageAlt: 'Atelier de communication et soft skills en entreprise',
        topics: [
          { group: 'Communication & relations', items: ['Communication interpersonnelle', 'Écoute active', 'Feedback', 'Résolution de conflits', 'Négociation'] },
          { group: 'Efficacité personnelle', items: ['Gestion du temps et des priorités', 'Prise de décision', 'Pensée critique', 'Adaptabilité', 'Résistance au changement'] },
          { group: 'Collaboration & créativité', items: ['Collaboration', 'Créativité', 'Délégation', 'Motivation', 'Résolution de problèmes'] },
          { group: 'Développement & vente', items: ['Coaching', 'Vente', 'Développement de carrière', 'Identification des lacunes', 'Acquisition de compétences', 'Mesure du succès'] },
        ],
        audience: 'Managers, responsables d’équipe, collaborateurs en contact client',
        format: 'Présentiel, distanciel ou hybride',
        duration: '1 à 3 jours selon le programme',
        benefits: ['Relations de travail apaisées', 'Décisions plus rapides', 'Meilleure coopération interne'],
      },
      {
        id: 'hospitality',
        category: 'industry',
        categoryLabel: 'Industrie',
        title: 'Hospitality',
        summary: 'Accueil et réception, restauration, boissons, housekeeping, tourisme, sécurité alimentaire.',
        detail: 'Des standards hôteliers concrets, applicables dès le lendemain, pour élever l’expérience client et sécuriser les opérations.',
        image: '/images/hospitality-management.png',
        imageAlt: 'Gestion hôtelière : moteur de réservation et back-office — illustration des domaines couverts par nos formations.',
        imageCaption: {
          fr: 'Illustration : gestion hôtelière (booking, back-office). Nos formations couvrent ces domaines.',
          en: 'Illustration: hotel management (booking, back-office). Our training covers these areas.',
        },
        topics: [
          { group: 'Front of House', items: ['Réception', 'Accueil', 'Conciergerie', 'Voiturier', 'Expérience client', 'Gestion des réclamations'] },
          { group: 'Food & Beverage', items: ['Service en salle', 'Restauration', 'Boissons & bar', 'Mixologie', 'Menus & allergènes'] },
          { group: 'Back of House', items: ['Cuisine', 'Housekeeping', 'Logistique', 'Sécurité alimentaire (HACCP)', 'Hygiène'] },
          { group: 'Tourisme & expérience', items: ['Tourisme', 'Parcours client', 'Expérience VIP', 'Ventes additionnelles'] },
        ],
        audience: 'Équipes hôtelières, F&B, réception, housekeeping, candidats croisière',
        format: 'Sur site principalement',
        duration: '2 à 5 jours',
        benefits: ['Expérience client homogène', 'Équipes autonomes', 'Conformité hygiène et sécurité'],
      },
      {
        id: 'leadership',
        category: 'leadership',
        categoryLabel: 'Leadership',
        title: 'Leadership',
        summary: 'Management, intelligence émotionnelle, gestion du changement, leadership agile, gestion de projet.',
        detail: 'Faites grandir vos managers : posture, feedback, gestion des priorités et conduite du changement.',
        image: '/images/leadership.png',
        imageAlt: 'Formation leadership et management d’équipe',
        topics: [
          { group: 'Posture managériale', items: ['Posture managériale', 'Feedback', 'Délégation', 'Gestion des priorités', 'Motivation d’équipe'] },
          { group: 'Intelligence émotionnelle', items: ['Intelligence émotionnelle', 'Gestion du stress', 'Empathie', 'Résolution de conflits'] },
          { group: 'Conduite du changement', items: ['Conduite du changement', 'Résistance au changement', 'Communication du changement', 'Leadership agile'] },
          { group: 'Projets & performance', items: ['Gestion de projet', 'Indicateurs de performance', 'Prise de décision', 'Coaching d’équipe'] },
        ],
        audience: 'Managers, futurs managers, chefs d’équipe',
        format: 'Présentiel ou hybride',
        duration: '2 à 4 jours',
        benefits: ['Managers plus confiants', 'Équipes plus engagées', 'Projets mieux pilotés'],
      },
      {
        id: 'compliance',
        category: 'risk',
        categoryLabel: 'Risques & conformité',
        title: 'Conformité',
        summary: 'Éthique, lutte contre le harcèlement, santé et sécurité, protection des données clients.',
        detail: 'Mettez vos équipes en conformité avec les exigences légales et éthiques, tout en préservant un climat de travail sain.',
        image: '/images/compliance.png',
        imageAlt: 'Formation conformité, éthique et sécurité au travail',
        topics: [
          { group: 'Éthique & conduite', items: ['Éthique et déontologie', 'Code de conduite', 'Lutte contre la corruption', 'Lutte contre le harcèlement'] },
          { group: 'Santé & sécurité', items: ['Santé et sécurité au travail', 'Gestes et postures', 'Évacuation & incendie', 'Sécurité alimentaire (HACCP)'] },
          { group: 'Données & conformité', items: ['Protection des données clients (RGPD)', 'Consentement', 'Sécurité de l’information', 'Traçabilité'] },
        ],
        audience: 'Tous collaborateurs, managers, RH',
        format: 'Présentiel ou e-learning',
        duration: '½ journée à 2 jours',
        benefits: ['Réduction des risques', 'Climat social apaisé', 'Traçabilité et preuves de conformité'],
      },
      {
        id: 'hr',
        category: 'people',
        categoryLabel: 'Compétences humaines',
        title: 'Ressources humaines',
        summary: 'Recrutement, gestion des talents, indicateurs RH, RH digitale, IA pour les RH.',
        detail: 'Structurez vos pratiques RH et outillez vos équipes pour attirer, développer et fidéliser les talents.',
        image: '/images/hr-ai.png',
        imageAlt: 'Intelligence artificielle appliquée aux ressources humaines — icônes de recrutement, données et talents.',
        topics: [
          { group: 'Acquisition', items: ['Recrutement', 'Marque employeur', 'Sourcing', 'Entretiens structurés', 'Onboarding'] },
          { group: 'Talents & carrières', items: ['Gestion des talents', 'Plans de carrière', 'Évaluation', 'Fidélisation', 'Succession planning'] },
          { group: 'Pilotage RH', items: ['Indicateurs RH', 'People analytics', 'Tableaux de bord', 'Reporting'] },
          { group: 'RH digitale & IA', items: ['RH digitale', 'SIRH', 'IA appliquée aux RH', 'Automatisation', 'Éthique de l’IA'] },
        ],
        audience: 'RH, managers, directions',
        format: 'Présentiel, distanciel ou hybride',
        duration: '1 à 3 jours',
        benefits: ['Processus RH plus efficaces', 'Décisions basées sur les données', 'Fidélisation des talents renforcée'],
      },
      {
        id: 'performance',
        category: 'strategy',
        categoryLabel: 'Stratégie & performance',
        title: 'Évaluation de la performance',
        summary: 'Diagnostic de la performance business et pistes d’amélioration.',
        detail: 'Un état des lieux structuré de vos performances, suivi de recommandations concrètes et priorisées.',
        image: '/images/performance.png',
        imageAlt: 'Analyse de performance et indicateurs clés en entreprise',
        topics: [
          { group: 'Diagnostic', items: ['Analyse des processus', 'Indicateurs clés', 'Benchmark', 'Identification des écarts'] },
          { group: 'Recommandations', items: ['Plan d’action priorisé', 'Feuille de route', 'Indicateurs de suivi'] },
        ],
        audience: 'Directions, responsables opérationnels',
        format: 'Sur site ou à distance',
        duration: 'À définir selon le périmètre',
        benefits: ['Vision claire des priorités', 'Plan d’action concret', 'Suivi mesurable'],
      },
      {
        id: 'team-programs',
        category: 'team',
        categoryLabel: 'Programmes d’équipe',
        title: 'Programmes d’équipe',
        summary: 'Team, Product, Quality Assurance et Diversity & Inclusion.',
        detail: 'Des programmes collectifs pour renforcer la cohésion, la maîtrise produit, la qualité et l’inclusion.',
        image: '/images/team-programs.png',
        imageAlt: 'Atelier collaboratif et cohésion d’équipe',
        topics: [
          { group: 'Team Trainings', items: ['Cohésion d’équipe', 'Communication d’équipe', 'Résolution de problèmes collectifs', 'Rituels d’équipe'] },
          { group: 'Product Trainings', items: ['Connaissance produit', 'Argumentaires', 'Démonstrations', 'Onboarding produit'] },
          { group: 'Quality Assurance', items: ['Standards qualité', 'Contrôles', 'Audits internes', 'Amélioration continue'] },
          { group: 'Diversity & Inclusion', items: ['Sensibilisation', 'Biais inconscients', 'Inclusion au quotidien', 'Management inclusif'] },
        ],
        audience: 'Équipes complètes, managers, RH',
        format: 'Sur site ou hybride',
        duration: 'À définir selon le programme',
        benefits: ['Équipes plus alignées', 'Meilleure maîtrise produit', 'Culture qualité et inclusion renforcées'],
      },
      {
        id: 'career-custom',
        category: 'career',
        categoryLabel: 'Carrière & sur-mesure',
        title: 'Carrière & sur-mesure',
        summary: 'Développement de carrière, montée en compétences et programmes sur mesure.',
        detail: 'Un parcours construit avec vous : développement de carrière, upskilling et programmes d’équipe sur mesure.',
        image: '/images/career-custom.png',
        imageAlt: 'Accompagnement carrière et montée en compétences',
        topics: [
          { group: 'Développement de carrière', items: ['Bilan de compétences', 'Plan de carrière', 'Entretiens de carrière', 'Personal branding'] },
          { group: 'Montée en compétences', items: ['Upskilling', 'Reskilling', 'Parcours certifiants', 'Acquisition de compétences'] },
          { group: 'Sur-mesure', items: ['Ateliers sur mesure', 'Programme d’intégration (onboarding)', 'Montée en compétences collectives', 'Coaching d’équipe'] },
        ],
        audience: 'Collaborateurs, équipes complètes, directions',
        format: 'Sur mesure, présentiel ou distanciel',
        duration: 'À définir selon le besoin',
        benefits: ['Contenu 100 % aligné sur vos enjeux', 'Engagement des équipes', 'Résultats mesurables'],
      },
    ],
    en: [
      {
        id: 'soft-skills',
        category: 'people',
        categoryLabel: 'People skills',
        title: 'Soft skills & interpersonal',
        summary: 'Communication, conflict resolution, negotiation, time management, coaching.',
        detail: 'Build the human skills that make the difference daily: communicate better, defuse tension, negotiate with impact and manage time with method.',
        image: '/images/soft-skills.png',
        imageAlt: 'Corporate communication and soft skills workshop',
        topics: [
          { group: 'Communication & relationships', items: ['Interpersonal communication', 'Active listening', 'Feedback', 'Conflict resolution', 'Negotiation'] },
          { group: 'Personal effectiveness', items: ['Time & priority management', 'Decision-making', 'Critical thinking', 'Adaptability', 'Resistance to change'] },
          { group: 'Collaboration & creativity', items: ['Collaboration', 'Creativity', 'Delegation', 'Motivation', 'Problem solving'] },
          { group: 'Development & sales', items: ['Coaching', 'Sales training', 'Career development', 'Identifying skill gaps', 'Skill acquisition', 'Measuring success'] },
        ],
        audience: 'Managers, team leads, customer-facing staff',
        format: 'On-site, remote or hybrid',
        duration: '1 to 3 days depending on the program',
        benefits: ['Healthier working relationships', 'Faster decisions', 'Better cross-team collaboration'],
      },
      {
        id: 'hospitality',
        category: 'industry',
        categoryLabel: 'Industry',
        title: 'Hospitality',
        summary: 'Front office & reception, F&B, beverages, housekeeping, tourism, food safety.',
        detail: 'Concrete hospitality standards, ready to apply the next day, to elevate the guest experience and secure operations.',
        image: '/images/hospitality-management.png',
        imageAlt: 'Hotel management: booking engine and back-office — illustration of the areas covered by our training.',
        imageCaption: {
          fr: 'Illustration : gestion hôtelière (booking, back-office). Nos formations couvrent ces domaines.',
          en: 'Illustration: hotel management (booking, back-office). Our training covers these areas.',
        },
        topics: [
          { group: 'Front of House', items: ['Reception', 'Front desk', 'Concierge', 'Valet', 'Guest experience', 'Complaint handling'] },
          { group: 'Food & Beverage', items: ['F&B service', 'Restaurant service', 'Beverages & bar', 'Mixology', 'Menus & allergens'] },
          { group: 'Back of House', items: ['Kitchen', 'Housekeeping', 'Logistics', 'Food safety (HACCP)', 'Hygiene'] },
          { group: 'Tourism & experience', items: ['Tourism', 'Guest journey', 'VIP experience', 'Upselling'] },
        ],
        audience: 'Hotel teams, F&B, front office, housekeeping, cruise candidates',
        format: 'Mainly on-site',
        duration: '2 to 5 days',
        benefits: ['Consistent guest experience', 'Autonomous teams', 'Health & safety compliance'],
      },
      {
        id: 'leadership',
        category: 'leadership',
        categoryLabel: 'Leadership',
        title: 'Leadership',
        summary: 'Management, emotional intelligence, change management, agile leadership, project management.',
        detail: 'Grow your managers: posture, feedback, priority management and change leadership.',
        image: '/images/leadership.png',
        imageAlt: 'Leadership and team management training',
        topics: [
          { group: 'Managerial posture', items: ['Managerial posture', 'Feedback', 'Delegation', 'Priority management', 'Team motivation'] },
          { group: 'Emotional intelligence', items: ['Emotional intelligence', 'Stress management', 'Empathy', 'Conflict resolution'] },
          { group: 'Leading change', items: ['Leading change', 'Resistance to change', 'Change communication', 'Agile leadership'] },
          { group: 'Projects & performance', items: ['Project management', 'Performance indicators', 'Decision-making', 'Team coaching'] },
        ],
        audience: 'Managers, future managers, team leads',
        format: 'On-site or hybrid',
        duration: '2 to 4 days',
        benefits: ['More confident managers', 'More engaged teams', 'Better-run projects'],
      },
      {
        id: 'compliance',
        category: 'risk',
        categoryLabel: 'Risk & compliance',
        title: 'Compliance',
        summary: 'Ethics, anti-harassment, health & safety, customer data protection.',
        detail: 'Bring your teams into legal and ethical compliance while preserving a healthy workplace.',
        image: '/images/compliance.png',
        imageAlt: 'Compliance, ethics and workplace safety training',
        topics: [
          { group: 'Ethics & conduct', items: ['Ethics & code of conduct', 'Anti-corruption', 'Anti-harassment'] },
          { group: 'Health & safety', items: ['Workplace health & safety', 'Ergonomics', 'Fire & evacuation', 'Food safety (HACCP)'] },
          { group: 'Data & compliance', items: ['Customer data protection (GDPR)', 'Consent', 'Information security', 'Traceability'] },
        ],
        audience: 'All employees, managers, HR',
        format: 'On-site or e-learning',
        duration: 'Half a day to 2 days',
        benefits: ['Reduced risk', 'Healthier workplace climate', 'Traceable compliance evidence'],
      },
      {
        id: 'hr',
        category: 'people',
        categoryLabel: 'People skills',
        title: 'Human Resources',
        summary: 'Recruiting, talent management, HR metrics, digital HR, AI for HR.',
        detail: 'Structure your HR practices and equip your teams to attract, develop and retain talent.',
        image: '/images/hr-ai.png',
        imageAlt: 'Artificial intelligence applied to human resources — recruiting, data and talent icons.',
        topics: [
          { group: 'Acquisition', items: ['Recruiting', 'Employer branding', 'Sourcing', 'Structured interviews', 'Onboarding'] },
          { group: 'Talent & careers', items: ['Talent management', 'Career paths', 'Assessment', 'Retention', 'Succession planning'] },
          { group: 'HR steering', items: ['HR metrics', 'People analytics', 'Dashboards', 'Reporting'] },
          { group: 'Digital HR & AI', items: ['Digital HR', 'HRIS', 'AI applied to HR', 'Automation', 'AI ethics'] },
        ],
        audience: 'HR teams, managers, leadership',
        format: 'On-site, remote or hybrid',
        duration: '1 to 3 days',
        benefits: ['More efficient HR processes', 'Data-driven decisions', 'Stronger talent retention'],
      },
      {
        id: 'performance',
        category: 'strategy',
        categoryLabel: 'Strategy & performance',
        title: 'Business performance assessment',
        summary: 'Business performance diagnosis and improvement levers.',
        detail: 'A structured review of your performance, followed by concrete, prioritized recommendations.',
        image: '/images/performance.png',
        imageAlt: 'Business performance analysis and key indicators',
        topics: [
          { group: 'Diagnosis', items: ['Process analysis', 'Key indicators', 'Benchmark', 'Gap identification'] },
          { group: 'Recommendations', items: ['Prioritized action plan', 'Roadmap', 'Tracking indicators'] },
        ],
        audience: 'Leadership, operational managers',
        format: 'On-site or remote',
        duration: 'To be defined based on scope',
        benefits: ['Clear view of priorities', 'Concrete action plan', 'Measurable follow-up'],
      },
      {
        id: 'team-programs',
        category: 'team',
        categoryLabel: 'Team programs',
        title: 'Team programs',
        summary: 'Team, Product, Quality Assurance and Diversity & Inclusion.',
        detail: 'Collective programs to strengthen cohesion, product mastery, quality and inclusion.',
        image: '/images/team-programs.png',
        imageAlt: 'Collaborative workshop and team cohesion',
        topics: [
          { group: 'Team Trainings', items: ['Team cohesion', 'Team communication', 'Collective problem solving', 'Team rituals'] },
          { group: 'Product Trainings', items: ['Product knowledge', 'Pitch & messaging', 'Demonstrations', 'Product onboarding'] },
          { group: 'Quality Assurance', items: ['Quality standards', 'Controls', 'Internal audits', 'Continuous improvement'] },
          { group: 'Diversity & Inclusion', items: ['Awareness', 'Unconscious bias', 'Everyday inclusion', 'Inclusive management'] },
        ],
        audience: 'Whole teams, managers, HR',
        format: 'On-site or hybrid',
        duration: 'To be defined based on the program',
        benefits: ['Better-aligned teams', 'Stronger product mastery', 'Quality and inclusion culture'],
      },
      {
        id: 'career-custom',
        category: 'career',
        categoryLabel: 'Career & tailor-made',
        title: 'Career & custom programs',
        summary: 'Career development, upskilling and tailor-made programs.',
        detail: 'A path co-built with you: career development, upskilling and tailor-made team programs.',
        image: '/images/career-custom.png',
        imageAlt: 'Career coaching and upskilling',
        topics: [
          { group: 'Career development', items: ['Skills assessment', 'Career plan', 'Career conversations', 'Personal branding'] },
          { group: 'Upskilling', items: ['Upskilling', 'Reskilling', 'Certification paths', 'Skill acquisition'] },
          { group: 'Tailor-made', items: ['Custom workshops', 'Onboarding program', 'Team upskilling', 'Team coaching'] },
        ],
        audience: 'Employees, whole teams, leadership',
        format: 'Tailor-made, on-site or remote',
        duration: 'To be defined based on need',
        benefits: ['100% aligned content', 'Higher team engagement', 'Measurable results'],
      },
    ],
  },
} as const

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const trainingIcons = [
  MessageCircle, Hotel, Users, ShieldCheck, BriefcaseBusiness,
  TrendingUp, UsersRound, Rocket,
]

const categoryIcons: Record<string, typeof MessageCircle> = {
  all: Filter, people: MessageCircle, industry: Hotel, leadership: Users,
  risk: ShieldCheck, strategy: TrendingUp, team: UsersRound, career: Rocket,
}

const QUICK_SEARCHES = [
  { fr: 'HACCP', en: 'HACCP' },
  { fr: 'Feedback', en: 'Feedback' },
  { fr: 'RGPD', en: 'GDPR' },
  { fr: 'IA', en: 'AI' },
  { fr: 'Coaching', en: 'Coaching' },
  { fr: 'Soft skills', en: 'Soft skills' },
]

type TopicGroup = { group: string; items: string[] }
type TrainingItem = {
  id: string
  category?: string
  categoryLabel?: string
  title: string
  summary: string
  detail: string
  image?: string
  imageAlt?: string
  imageCaption?: { fr: string; en: string }
  topics: readonly TopicGroup[]
  audience: string
  format: string
  duration: string
  benefits: readonly string[]
}

function normalize(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

function matchesSearch(item: TrainingItem, query: string) {
  if (!query.trim()) return true
  const q = normalize(query.trim())
  const haystack = [
    item.title, item.summary, item.detail, item.categoryLabel ?? '',
    ...item.topics.flatMap((g) => [g.group, ...g.items]),
    ...item.benefits,
  ].join(' ')
  return normalize(haystack).includes(q)
}

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim()
  if (!q) return <>{text}</>
  const norm = normalize(text)
  const normQ = normalize(q)
  const idx = norm.indexOf(normQ)
  if (idx === -1) return <>{text}</>
  const start = text.slice(0, idx)
  const match = text.slice(idx, idx + q.length)
  const end = text.slice(idx + q.length)
  return (
    <>
      {start}
      <mark className="rounded bg-[var(--brand-orange)]/25 px-0.5 text-foreground">{match}</mark>
      {end}
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Image avec fallback élégant (anti-image-cassée)                    */
/* ------------------------------------------------------------------ */

function ServiceImage({
  src,
  alt,
  icon: Icon,
  variant = 'banner',
  className = '',
}: {
  src?: string
  alt: string
  icon: typeof MessageCircle
  variant?: 'banner' | 'thumb'
  className?: string
}) {
  const [failed, setFailed] = useState(false)

  if (src && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        loading="lazy"
        className={className}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--brand-navy)] via-[#123c8a] to-[var(--brand-blue)] ${className}`}
    >
      <span className="absolute -right-8 -top-10 size-40 rotate-12 rounded-3xl bg-[var(--brand-teal)]/20 blur-xl" />
      <span className="absolute -bottom-12 -left-8 size-44 -rotate-12 rounded-full bg-[var(--brand-sky)]/20 blur-xl" />
      <Icon
        aria-hidden="true"
        className={variant === 'banner' ? 'relative z-10 size-14 text-white/85' : 'relative z-10 size-9 text-white/85'}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  TopicAccordion                                                     */
/* ------------------------------------------------------------------ */

function TopicAccordion({
  topics,
  lang,
  query = '',
  autoOpenAll = false,
}: {
  topics: readonly TopicGroup[]
  lang: 'fr' | 'en'
  query?: string
  autoOpenAll?: boolean
}) {
  const initial = useMemo(() => {
    if (autoOpenAll) return new Set(topics.map((_, i) => i))
    if (!query.trim()) return new Set([0])
    const s = new Set<number>()
    const q = normalize(query.trim())
    topics.forEach((g, i) => {
      const inGroup = normalize([g.group, ...g.items].join(' ')).includes(q)
      if (inGroup) s.add(i)
    })
    return s.size ? s : new Set([0])
  }, [topics, query, autoOpenAll])

  const [openGroups, setOpenGroups] = useState<Set<number>>(initial)
  useEffect(() => setOpenGroups(initial), [initial])

  const toggle = (index: number) => {
    setOpenGroups((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }
  const totalItems = topics.reduce((n, g) => n + g.items.length, 0)
  const visibleGroups = autoOpenAll ? topics : topics.slice(0, 3)
  const hasMoreGroups = !autoOpenAll && topics.length > 3

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-[.14em] text-[var(--brand-teal)]">
          {tr(lang, TServices.topicsLabel)}
        </p>
        <span className="text-[11px] font-semibold text-muted-foreground">
          {totalItems} {tr(lang, TServices.topicsCount)}
        </span>
      </div>
      <div className="mt-3 flex flex-col gap-2">
        {visibleGroups.map((g, index) => {
          const isOpen = openGroups.has(index)
          return (
            <div key={g.group} className="overflow-hidden rounded-xl border border-border bg-muted/40">
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2">
                  <span className="grid size-6 place-items-center rounded-md bg-[var(--brand-teal)]/12 text-[11px] font-bold text-[var(--brand-teal)]">
                    {g.items.length}
                  </span>
                  {g.group}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && (
                <ul className="grid gap-1.5 border-t border-border/70 px-3.5 py-3 sm:grid-cols-2">
                  {g.items.map((m) => (
                    <li key={m} className="flex items-start gap-2 text-sm leading-relaxed">
                      <Check className="mt-0.5 size-4 shrink-0 text-[var(--brand-teal)]" aria-hidden="true" />
                      <span><Highlight text={m} query={query} /></span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>
      {hasMoreGroups && (
        <p className="mt-2 text-[11px] text-muted-foreground">
          + {topics.length - 3} {lang === 'fr' ? 'autres groupes' : 'more groups'}
        </p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  SectionHeading local                                               */
/* ------------------------------------------------------------------ */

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

/* ------------------------------------------------------------------ */
/*  TrainingSection                                                    */
/* ------------------------------------------------------------------ */

export function TrainingSection() {
  const { lang } = useI18n()
  const items = tr(lang, TServices.items) as readonly TrainingItem[]

  const [activeId, setActiveId] = useState<string | null>(null)
  const [category, setCategory] = useState<string>('all')
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [expandedInline, setExpandedInline] = useState<Set<string>>(new Set())
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const active = items.find((i) => i.id === activeId) ?? null
  const lastTrigger = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)

  const categories = useMemo(() => {
    const map = new Map<string, string>()
    items.forEach((item) => {
      const key = item.category ?? 'all'
      const label = item.categoryLabel ?? key
      if (!map.has(key)) map.set(key, label)
    })
    return Array.from(map.entries())
  }, [items])

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchCat = category === 'all' || item.category === category
      const matchQuery = matchesSearch(item, query)
      return matchCat && matchQuery
    })
  }, [items, category, query])

  const hasActiveFilters = category !== 'all' || query.trim().length > 0

  const resetFilters = () => {
    setCategory('all')
    setQuery('')
  }

  const toggleInline = (id: string) => {
    setExpandedInline((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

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

  const activeIndex = active ? items.findIndex((i) => i.id === active.id) : -1
  const ActiveIcon = activeIndex >= 0 ? trainingIcons[activeIndex] ?? Sparkles : Sparkles

  return (
    <section id="formations" className="section-pad">
      <div className="section-wrap">
        <SectionHeading
          eyebrow={tr(lang, TServices.eyebrow)}
          title={tr(lang, TServices.title)}
          description={tr(lang, TServices.description)}
        />

        {/* ---- Panneau de filtre adaptatif ---- */}
        <div className="mb-6 rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4">
          <div className="flex items-center gap-2">
            <div className="relative min-w-0 flex-1">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tr(lang, TServices.searchPlaceholder)}
                aria-label={tr(lang, TServices.searchLabel)}
                className="form-control h-11 w-full pl-3.5 pr-10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label={tr(lang, TServices.clearSearch)}
                >
                  <X aria-hidden="true" className="size-3.5" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label={tr(lang, TServices.viewLabel)}
              className="inline-flex shrink-0 rounded-xl border border-border bg-background p-1"
            >
              <button
                type="button"
                onClick={() => setView('grid')}
                aria-pressed={view === 'grid'}
                aria-label={tr(lang, TServices.viewGrid)}
                className={`inline-flex items-center justify-center rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 ${
                  view === 'grid'
                    ? 'bg-[var(--brand-navy)] text-white'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <LayoutGrid aria-hidden="true" className="size-4 sm:mr-1.5" />
                <span className="hidden sm:inline">{tr(lang, TServices.viewGrid)}</span>
              </button>
              <button
                type="button"
                onClick={() => setView('list')}
                aria-pressed={view === 'list'}
                aria-label={tr(lang, TServices.viewList)}
                className={`inline-flex items-center justify-center rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 ${
                  view === 'list'
                    ? 'bg-[var(--brand-navy)] text-white'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <ListIcon aria-hidden="true" className="size-4 sm:mr-1.5" />
                <span className="hidden sm:inline">{tr(lang, TServices.viewList)}</span>
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 sm:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground"
            >
              <SlidersHorizontal aria-hidden="true" className="size-3.5" />
              {tr(lang, TServices.filtersToggle)}
              {hasActiveFilters && (
                <span className="grid size-4 place-items-center rounded-full bg-[var(--brand-navy)] text-[10px] text-white">
                  {(category !== 'all' ? 1 : 0) + (query.trim() ? 1 : 0)}
                </span>
              )}
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-blue)]"
              >
                <X aria-hidden="true" className="size-3.5" />
                {tr(lang, TServices.resetFilters)}
              </button>
            )}
          </div>

          <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} sm:block`}>
            <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {tr(lang, TServices.quickLabel)}
              </span>
              {QUICK_SEARCHES.map((q) => {
                const isActive = query === q[lang]
                return (
                  <button
                    key={q[lang]}
                    type="button"
                    onClick={() => setQuery(isActive ? '' : q[lang])}
                    className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      isActive
                        ? 'border-[var(--brand-navy)] bg-[var(--brand-navy)] text-white'
                        : 'border-border bg-background text-muted-foreground hover:border-[var(--brand-sky)] hover:text-foreground'
                    }`}
                  >
                    {q[lang]}
                  </button>
                )
              })}
            </div>

            <div
              role="group"
              aria-label={tr(lang, TServices.filterLabel)}
              className="mt-3 flex items-center gap-2 overflow-x-auto border-t border-border/70 pt-3 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible"
            >
              <button
                type="button"
                onClick={() => setCategory('all')}
                aria-pressed={category === 'all'}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                  category === 'all'
                    ? 'border-[var(--brand-navy)] bg-[var(--brand-navy)] text-white shadow-sm'
                    : 'border-border bg-background text-muted-foreground hover:border-[var(--brand-sky)] hover:text-foreground'
                }`}
              >
                <Filter aria-hidden="true" className="size-3.5" />
                {tr(lang, TServices.allFilter)}
                <span className={`rounded-full px-1.5 text-[10px] ${category === 'all' ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'}`}>
                  {items.length}
                </span>
              </button>

              {categories.map(([key, label]) => {
                const Icon = categoryIcons[key] ?? Filter
                const count = items.filter((it) => it.category === key).length
                const isActive = category === key
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCategory(key)}
                    aria-pressed={isActive}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                      isActive
                        ? 'border-[var(--brand-navy)] bg-[var(--brand-navy)] text-white shadow-sm'
                        : 'border-border bg-background text-muted-foreground hover:border-[var(--brand-sky)] hover:text-foreground'
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-3.5" />
                    {label}
                    <span className={`rounded-full px-1.5 text-[10px] ${isActive ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'}`}>
                      {count}
                    </span>
                  </button>
                )
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold text-[var(--brand-blue)] transition-colors hover:bg-[var(--brand-blue)]/10 sm:inline-flex"
                >
                  <X aria-hidden="true" className="size-3.5" />
                  {tr(lang, TServices.resetFilters)}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ---- Compteur ---- */}
        <div className="mb-5 flex items-center justify-between gap-3 text-xs text-muted-foreground">
          <span aria-live="polite">
            <strong className="font-semibold text-foreground">{filteredItems.length}</strong>{' '}
            {tr(lang, TServices.resultsLabel)}
          </span>
        </div>

        {/* ---- Vue ---- */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-muted/40 p-10 text-center">
            <p className="text-sm text-muted-foreground">{tr(lang, TServices.emptyFilter)}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-blue)] underline-offset-2 hover:underline"
            >
              {tr(lang, TServices.resetFilters)}
            </button>
          </div>
        ) : view === 'grid' ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const originalIndex = items.findIndex((i) => i.id === item.id)
              const Icon = trainingIcons[originalIndex] ?? Sparkles
              const isIndustry = item.category === 'industry'
              const topicsCount = item.topics.reduce((n, g) => n + g.items.length, 0)
              const previewTopics = item.topics.slice(0, 2).flatMap((g) => g.items.slice(0, 2))
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={(e) => open(item.id, e.currentTarget)}
                  className={`training-card group relative text-left focus-visible:outline-none ${
                    isIndustry ? 'training-card-featured' : ''
                  }`}
                  aria-haspopup="dialog"
                  aria-expanded={activeId === item.id}
                >
                  {/* Vignette image en haut de la carte */}
                  <div className="relative -mx-5 -mt-5 mb-4 h-36 overflow-hidden rounded-t-[1.1rem] sm:-mx-6 sm:-mt-6">
                    <ServiceImage
                      src={item.image}
                      alt={item.imageAlt ?? item.title}
                      icon={Icon}
                      variant="thumb"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--brand-navy)]/70 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 grid size-9 place-items-center rounded-xl bg-white/90 text-[var(--brand-blue)] shadow-sm backdrop-blur">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="absolute right-3 top-3 rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur">
                      {String(originalIndex + 1).padStart(2, '0')}
                    </span>
                    {item.categoryLabel && (
                      <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[.12em] text-[var(--brand-navy)] shadow-sm">
                        {item.categoryLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight">
                    <Highlight text={item.title} query={query} />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    <Highlight text={item.summary} query={query} />
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {previewTopics.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                      >
                        <Highlight text={t} query={query} />
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-muted-foreground">
                      {topicsCount} {tr(lang, TServices.topicsCount)}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-blue)] opacity-70 transition-opacity group-hover:opacity-100">
                      {tr(lang, TServices.openLabel)}
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredItems.map((item) => {
              const originalIndex = items.findIndex((i) => i.id === item.id)
              const Icon = trainingIcons[originalIndex] ?? Sparkles
              const isExpanded = expandedInline.has(item.id)
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5"
                >
                  <header className="flex items-start gap-3">
                    <span className={`service-icon ${originalIndex % 2 ? 'service-icon-accent' : ''}`}>
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      {item.categoryLabel && (
                        <span className="inline-block rounded-full bg-[var(--brand-teal)]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[.12em] text-[var(--brand-teal)]">
                          {item.categoryLabel}
                        </span>
                      )}
                      <h3 className="mt-1 text-lg font-semibold tracking-tight">
                        <Highlight text={item.title} query={query} />
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        <Highlight text={item.summary} query={query} />
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => open(item.id, e.currentTarget)}
                      className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-[var(--brand-blue)] transition-colors hover:bg-muted sm:inline-flex"
                    >
                      {tr(lang, TServices.openLabel)}
                      <ArrowRight aria-hidden="true" className="size-3.5" />
                    </button>
                  </header>

                  <div className="mt-4 border-t border-border/70 pt-4">
                    <TopicAccordion
                      topics={item.topics}
                      lang={lang}
                      query={query}
                      autoOpenAll={isExpanded}
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                      <span><strong className="font-semibold text-foreground">{tr(lang, TServices.audienceLabel)} :</strong> {item.audience}</span>
                      <span><strong className="font-semibold text-foreground">{tr(lang, TServices.durationLabel)} :</strong> {item.duration}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleInline(item.id)}
                      className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[var(--brand-blue)] hover:underline"
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? tr(lang, TServices.showLessTopics) : tr(lang, TServices.showAllTopics)}
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>

      {/* ---- Drawer détail (mode grille) ---- */}
      {active &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-stretch justify-end bg-[#06173a]/70 backdrop-blur-sm sm:items-center sm:justify-center"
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
              className="service-detail relative flex h-full w-full max-w-2xl flex-col overflow-hidden bg-background shadow-2xl outline-none sm:h-auto sm:max-h-[90vh] sm:rounded-3xl"
            >
              {/* Bandeau image systématique */}
              <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-60">
                <ServiceImage
                  src={active.image}
                  alt={active.imageAlt ?? active.title}
                  icon={ActiveIcon}
                  variant="banner"
                  className="h-full w-full object-cover"
                />
                {/* Dégradé non-interactif */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--brand-navy)] via-[var(--brand-navy)]/55 to-[var(--brand-navy)]/10"
                />
                {/* Bouton Fermer : z-30, pointer-events-auto, au-dessus de tout */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveId(null)
                  }}
                  className="absolute right-3 top-3 z-30 grid size-10 place-items-center rounded-lg bg-white/20 text-white shadow-lg backdrop-blur transition-colors hover:bg-white/30 active:scale-95"
                  aria-label={tr(lang, TServices.closeLabel)}
                >
                  <CloseIcon className="size-5" aria-hidden="true" />
                </button>
                {/* Contenu texte du bandeau : pointer-events-none pour ne pas gêner */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-white/90 backdrop-blur">
                    {active.categoryLabel ?? tr(lang, TServices.eyebrow)}
                  </span>
                  <h3
                    id="service-detail-title"
                    className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                  >
                    {active.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-white/80">
                    {active.detail}
                  </p>
                </div>
              </div>

              {/* Corps */}
              <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
                {active.imageCaption && (
                  <p className="mb-5 text-[11px] leading-snug text-muted-foreground">
                    {active.imageCaption[lang]}
                  </p>
                )}

                <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
                  <TopicAccordion topics={active.topics} lang={lang} query={query} />

                  <div className="flex flex-col gap-5">
                    <dl className="grid gap-3 rounded-2xl border border-border bg-muted/50 p-4 text-sm">
                      <div className="flex items-start gap-3">
                        <UsersIcon className="mt-0.5 size-4 shrink-0 text-[var(--brand-blue)]" aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] font-bold uppercase tracking-[.12em] text-muted-foreground">
                            {tr(lang, TServices.audienceLabel)}
                          </dt>
                          <dd className="mt-0.5 font-medium leading-snug">{active.audience}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <LayoutGrid className="mt-0.5 size-4 shrink-0 text-[var(--brand-blue)]" aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] font-bold uppercase tracking-[.12em] text-muted-foreground">
                            {tr(lang, TServices.formatLabel)}
                          </dt>
                          <dd className="mt-0.5 font-medium leading-snug">{active.format}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="mt-0.5 size-4 shrink-0 text-[var(--brand-blue)]" aria-hidden="true" />
                        <div>
                          <dt className="text-[11px] font-bold uppercase tracking-[.12em] text-muted-foreground">
                            {tr(lang, TServices.durationLabel)}
                          </dt>
                          <dd className="mt-0.5 font-medium leading-snug">{active.duration}</dd>
                        </div>
                      </div>
                    </dl>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[.14em] text-[var(--brand-teal)]">
                        {tr(lang, TServices.benefitsLabel)}
                      </p>
                      <ul className="mt-3 grid gap-2">
                        {active.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-sm">
                            <SparklesIcon
                              className="mt-0.5 size-4 shrink-0 text-[var(--brand-orange)]"
                              aria-hidden="true"
                            />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer sticky : bouton Fermer principal + secondaire */}
              <div className="flex shrink-0 gap-2 border-t border-border bg-background/95 px-6 py-4 backdrop-blur sm:px-8">
                <a href="#contact" onClick={() => setActiveId(null)} className="button-primary flex-1">
                  {tr(lang, TServices.cta)} <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-border px-4 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted"
                >
                  {tr(lang, TServices.closeLabel)}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  )
}