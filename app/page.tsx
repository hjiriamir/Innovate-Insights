import {
  Header, Hero, StatsBand, TrainingSection, WhySection, MethodSection,
  CruiseSection, TeamSection, TestimonialsSection, FaqSection,
  ContactSection, CtaBand, Footer,
} from './sections'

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