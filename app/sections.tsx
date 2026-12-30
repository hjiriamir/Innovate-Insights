'use client'

import { TrainingSection } from '../components/services'
import { MethodSection } from '../components/method'
import { Hero } from '../components/sections/hero'
import { StatsBand } from '../components/sections/stats-band'
import { WhySection } from '../components/sections/why'
import { CruiseSection } from '../components/sections/cruise'
import { TeamSection } from '../components/sections/team'
import { TestimonialsSection } from '../components/sections/testimonials'
import { FaqSection } from '../components/sections/faq'
import { ContactSection } from '../components/sections/contact'
import { CtaBand } from '../components/sections/cta-band'
import { Footer } from '../components/sections/footer'

/* Réexports pour ne pas casser app/page.tsx */
export {
  Hero,
  StatsBand,
  WhySection,
  CruiseSection,
  TeamSection,
  TestimonialsSection,
  FaqSection,
  ContactSection,
  CtaBand,
  Footer,
  TrainingSection,
  MethodSection,
}

/* Orchestrateur optionnel */
export function PageSections() {
  return (
    <>
      <Hero />
      <StatsBand />
      <TrainingSection />
      <WhySection />
      <MethodSection />
      <CruiseSection />
      <TeamSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
      <CtaBand />
    </>
  )
}