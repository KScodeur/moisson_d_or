import './App.css'
import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { LevelsBand } from './components/LevelsBand'
import { AboutSection } from './components/AboutSection'
import { ProgramsSection } from './components/ProgramsSection'
import { ExcellenceSection } from './components/ExcellenceSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { RentreeBanner } from './components/RentreeBanner'
import { InfoBand } from './components/InfoBand'
import { CtaSection } from './components/CtaSection'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Navigation />
      <Hero />
      <LevelsBand />
      <AboutSection />
      <ProgramsSection />
      <ExcellenceSection />
      <TestimonialsSection />
      <RentreeBanner />
      <InfoBand />
      <CtaSection />
      <Footer />
    </>
  )
}

export default App
