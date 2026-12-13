import { AnimatePresence } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { CommandPalette } from './components/layout/CommandPalette'
import { CursorGlow } from './components/layout/CursorGlow'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { Preloader } from './components/layout/Preloader'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { ScrollTop } from './components/layout/ScrollTop'
import { About } from './components/sections/About'
import { Achievements, Certifications } from './components/sections/Achievements'
import { BeyondCoding } from './components/sections/BeyondCoding'
import { Contact } from './components/sections/Contact'
import { Education } from './components/sections/Education'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { Marquee } from './components/ui/Marquee'
import { useTheme } from './hooks/useTheme'

function shouldShowPreloader() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem('vm-intro-seen')
  } catch {
    return true
  }
}

export default function App() {
  const { theme, toggle } = useTheme()
  const [loading, setLoading] = useState(shouldShowPreloader)
  const [palette, setPalette] = useState(false)

  const finish = useCallback(() => {
    setLoading(false)
    try {
      sessionStorage.setItem('vm-intro-seen', '1')
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <AnimatePresence>{loading && <Preloader key="preloader" onDone={finish} />}</AnimatePresence>
      <ScrollProgress />
      <CursorGlow />
      <Navbar theme={theme} onToggleTheme={toggle} onOpenPalette={() => setPalette(true)} />
      <main id="main" className="relative z-[2]">
        <Hero ready={!loading} />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Certifications />
        <Education />
        <BeyondCoding />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
      <CommandPalette open={palette} onClose={() => setPalette(false)} theme={theme} onToggleTheme={toggle} />
    </>
  )
}
