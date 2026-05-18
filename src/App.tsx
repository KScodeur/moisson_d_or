import { useEffect } from 'react'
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
  useEffect(() => {
    const sections = document.querySelectorAll('.animate-section')

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
        } else {
          entry.target.classList.remove('is-visible')
        }
      })
    })

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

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