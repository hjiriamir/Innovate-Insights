import { Header } from '../components/header'
import {
  Hero, StatsBand, WhySection,
  CruiseSection, TeamSection, TestimonialsSection, FaqSection,
  ContactSection, CtaBand, Footer,
} from './sections'
import { TrainingSection } from '../components/services'
import { MethodSection } from '../components/method'

export default function Page() {
  return (
    <>
      <Header />
      <main>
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
      </main>
      <Footer />
    </>
  )
}