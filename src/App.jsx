import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import WorkSection from './components/WorkSection'
import ColorLabSection from './components/ColorLabSection'
import SoftwareSection from './components/SoftwareSection'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import ProjectViewer from './components/ProjectViewer'
import ShowreelModal from './components/ShowreelModal'
import { projects } from './data/portfolioData'

function CursorAmbientGlow() {
  const glowRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const el = glowRef.current
    if (!el) return

    const onMove = (e) => {
      el.style.transform = `translate3d(${e.clientX - 250}px, ${e.clientY - 250}px, 0)`
      el.style.opacity = '1'
    }
    const onLeave = () => {
      el.style.opacity = '0'
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      className="cursor-ambient-glow"
      style={{ opacity: 0, transform: 'translate3d(-250px, -250px, 0)' }}
      aria-hidden="true"
    />
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('ephi_portfolio_theme') || 'dark'
  })
  const [activeProjectId, setActiveProjectId] = useState(null)
  const [showreelOpen, setShowreelOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('ephi_portfolio_theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <>
      <CursorAmbientGlow />
      <div className="film-grain" aria-hidden="true" />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero onOpenShowreel={() => setShowreelOpen(true)} />
        <Marquee />
        <WorkSection onSelectProject={(id) => setActiveProjectId(id)} />
        <ColorLabSection />
        <SoftwareSection />
        <AboutSection />
        <ContactSection />
      </main>

      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
        onOpenProject={(id) => setActiveProjectId(id)}
      />

      {activeProjectId && (
        <ProjectViewer
          projects={projects}
          projectId={activeProjectId}
          onNavigate={(id) => setActiveProjectId(id)}
          onClose={() => setActiveProjectId(null)}
        />
      )}
    </>
  )
}
