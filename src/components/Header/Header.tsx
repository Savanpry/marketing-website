import { useEffect, useRef, useState } from 'react'
import { HEADER_CTA, NAV_ITEMS, SITE_BRAND, type NavItem } from '@/data/navigation'
import './Header.css'

export interface HeaderProps {
  activeNavId?: NavItem['id']
  onNavigate?: (item: Pick<NavItem, 'id' | 'label' | 'href' | 'implemented'>) => void
  onMenuOpenChange?: (isOpen: boolean) => void
}

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function Header({ activeNavId = 'home', onNavigate, onMenuOpenChange }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null)
  const lastMenuLinkRef = useRef<HTMLAnchorElement>(null)
  const wasMenuOpenRef = useRef(false)

  const desktopItems = NAV_ITEMS.filter((item) => item.showInDesktop)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 900px)')
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false)
      }
    }

    mediaQuery.addEventListener('change', handleViewportChange)
    return () => mediaQuery.removeEventListener('change', handleViewportChange)
  }, [])

  useEffect(() => {
    onMenuOpenChange?.(isMenuOpen)
  }, [isMenuOpen, onMenuOpenChange])

  useEffect(() => {
    if (!isMenuOpen) {
      if (wasMenuOpenRef.current && !window.matchMedia('(min-width: 900px)').matches) {
        menuButtonRef.current?.focus()
      }
      wasMenuOpenRef.current = false
      return
    }

    wasMenuOpenRef.current = true
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusFrame = window.requestAnimationFrame(() => {
      firstMenuLinkRef.current?.focus()
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      if (event.shiftKey && document.activeElement === menuButtonRef.current) {
        event.preventDefault()
        lastMenuLinkRef.current?.focus()
      } else if (!event.shiftKey && document.activeElement === lastMenuLinkRef.current) {
        event.preventDefault()
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  const handleDestinationClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: Pick<NavItem, 'id' | 'label' | 'href' | 'implemented'>,
  ) => {
    event.preventDefault()
    const wasOpen = isMenuOpen
    setIsMenuOpen(false)
    onNavigate?.(target)

    if (target.implemented && target.href.startsWith('#')) {
      const targetId = target.href.slice(1)
      const scrollToTarget = () => {
        document.getElementById(targetId)?.scrollIntoView()
      }
      if (wasOpen) {
        window.requestAnimationFrame(scrollToTarget)
      } else {
        scrollToTarget()
      }
    }
  }

  return (
    <>
      <header
        className={`site-header${isScrolled ? ' site-header--scrolled' : ''}${
          isMenuOpen ? ' site-header--menu-open' : ''
        }`}
      >
        <div className="container site-header__inner">
          <a
            href="#home"
            className="site-header__brand"
            onClick={(event) =>
              handleDestinationClick(event, {
                id: 'home',
                label: 'Home',
                href: '#home',
                implemented: true,
              })
            }
          >
            {SITE_BRAND.name}
            <span className="site-header__brand-accent">{SITE_BRAND.accentMark}</span>
          </a>

          <nav className="site-header__nav" aria-label="Primary">
            {desktopItems.map((item) => {
              const isActive = item.id === activeNavId
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`type-nav site-header__link${
                    isActive ? ' site-header__link--active' : ''
                  }`}
                  onClick={(event) => handleDestinationClick(event, item)}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <a
            href={HEADER_CTA.href}
            className="site-header__cta"
            onClick={(event) => handleDestinationClick(event, HEADER_CTA)}
          >
            {HEADER_CTA.label}
            <ArrowUpRight className="site-header__cta-icon" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="site-header__menu-btn"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="site-header__hamburger" aria-hidden="true">
              <span className="site-header__hamburger-line site-header__hamburger-line--top" />
              <span className="site-header__hamburger-line site-header__hamburger-line--bottom" />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-menu${isMenuOpen ? ' mobile-menu--open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <nav aria-label="Mobile">
          <ul className="mobile-menu__list">
            {NAV_ITEMS.map((item, index) => {
              const isActive = item.id === activeNavId
              const isFirst = index === 0
              const isLast = index === NAV_ITEMS.length - 1
              return (
                <li key={item.id} className="mobile-menu__item">
                  <a
                    ref={isFirst ? firstMenuLinkRef : isLast ? lastMenuLinkRef : undefined}
                    href={item.href}
                    tabIndex={isMenuOpen ? 0 : -1}
                    aria-current={isActive ? 'location' : undefined}
                    className={`mobile-menu__link${
                      isActive ? ' mobile-menu__link--active' : ''
                    }`}
                    onClick={(event) => handleDestinationClick(event, item)}
                  >
                    <span className="mobile-menu__link-main">
                      <span className="mobile-menu__number">{item.number}</span>
                      <span className="mobile-menu__label">{item.label}</span>
                    </span>
                    <ArrowUpRight className="mobile-menu__arrow" />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mobile-menu__footer">
          <span className="type-label">
            {SITE_BRAND.name}
            {SITE_BRAND.accentMark} — Creative Direction
          </span>
        </div>
      </div>
    </>
  )
}
