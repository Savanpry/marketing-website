import { useEffect, useState } from 'react'
import { Header } from '@/components/Header/Header'
import type { NavItem } from '@/data/navigation'
import { About } from '@/sections/About/About'
import { Contact } from '@/sections/Contact/Contact'
import { Footer } from '@/sections/Footer/Footer'
import { Hero } from '@/sections/Hero/Hero'
import { Portfolio } from '@/sections/Portfolio/Portfolio'
import { Process } from '@/sections/Process/Process'
import { Services } from '@/sections/Services/Services'

export function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeNavId, setActiveNavId] = useState<NavItem['id']>('home')
  const [navNotice, setNavNotice] = useState<string | null>(null)

  useEffect(() => {
    if (!navNotice) return
    const timer = window.setTimeout(() => setNavNotice(null), 5000)
    return () => window.clearTimeout(timer)
  }, [navNotice])

  useEffect(() => {
    const sections = [
      { id: 'home' as const, el: document.getElementById('home') },
      { id: 'about' as const, el: document.getElementById('about') },
      { id: 'services' as const, el: document.getElementById('services') },
      { id: 'work' as const, el: document.getElementById('work') },
      { id: 'contact' as const, el: document.getElementById('contact') },
    ].filter(
      (item): item is { id: NavItem['id']; el: HTMLElement } => item.el !== null,
    )

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (!visible) return
        const matched = sections.find((section) => section.el === visible.target)
        if (matched) {
          setActiveNavId(matched.id)
        }
      },
      { rootMargin: '-40% 0px -45% 0px' },
    )

    sections.forEach((section) => observer.observe(section.el))
    return () => observer.disconnect()
  }, [])

  const handleNavigate = (item: Pick<NavItem, 'id' | 'label' | 'href' | 'implemented'>) => {
    if (item.implemented) {
      setNavNotice(null)
      return
    }
    setNavNotice(`${item.label} section (${item.href}) is scheduled for an upcoming phase.`)
  }

  return (
    <>
      <Header
        activeNavId={activeNavId}
        onNavigate={handleNavigate}
        onMenuOpenChange={setIsMobileMenuOpen}
      />
      <main id="main-content" inert={isMobileMenuOpen}>
        <Hero pendingNotice={navNotice} onExploreWork={() => setNavNotice(null)} />
        <About />
        <Services />
        <Portfolio />
        <Process />
        <Contact />
      </main>
      <Footer inert={isMobileMenuOpen} />
    </>
  )
}
