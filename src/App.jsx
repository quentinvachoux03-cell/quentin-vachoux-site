import { useState, useEffect } from 'react'
import './index.css'

import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import LogoSlider  from './components/LogoSlider'
import Showreel    from './components/Showreel'
import Offres         from './components/Offres'
import ServiceTicker  from './components/ServiceTicker'
import Process        from './components/Process'
import Portfolio from './components/Portfolio'
import Contact   from './components/Contact'
import Footer    from './components/Footer'

export default function App() {
  const [showreel, setShowreel]   = useState(false)
  const [scrolled, setScrolled]   = useState(false)
  const [showCurtain, setShowCurtain] = useState(true)

  // Reveal au scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  // Fond navbar après le hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight - 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Rideau d'ouverture cinéma */}
      {showCurtain && (
        <div className="qv-curtain" onAnimationEnd={() => setShowCurtain(false)} />
      )}

      <Navbar scrolled={scrolled} />
      <Hero />
      <LogoSlider />
      <Showreel playing={showreel} onToggle={() => setShowreel(v => !v)} />
      <Offres />
      <ServiceTicker />
      <Process />
      <Portfolio />
      <Contact />
      <Footer />
    </>
  )
}
