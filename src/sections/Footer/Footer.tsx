import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FOOTER_CONTENT } from '@/data/footer'
import './Footer.css'

gsap.registerPlugin(ScrollTrigger)

export interface FooterProps {
  inert?: boolean
}

export function Footer({ inert = false }: FooterProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  const footerRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const wordmarkRef = useRef<HTMLSpanElement>(null)
  const hasToggledMotionRef = useRef(false)

  const currentYear = new Date().getFullYear()

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleMotionChange = (event: MediaQueryListEvent) => {
      hasToggledMotionRef.current = true
      setPrefersReducedMotion(event.matches)
    }

    motionQuery.addEventListener('change', handleMotionChange)
    return () => motionQuery.removeEventListener('change', handleMotionChange)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) {
      return
    }

    const isRestoringMotion = hasToggledMotionRef.current

    const ctx = gsap.context(() => {
      const shouldAnimateElement = (el: HTMLElement | null) => {
        if (!el) return false
        if (!isRestoringMotion) return true
        return el.getBoundingClientRect().top >= window.innerHeight * 0.9
      }

      if (shouldAnimateElement(headerRef.current)) {
        const lines = lineRefs.current.filter((el): el is HTMLSpanElement => el !== null)

        const introTimeline = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 88%',
            once: true,
          },
        })

        introTimeline
          .from(headerRef.current, {
            y: 12,
            opacity: 0,
            duration: 0.45,
            clearProps: 'all',
          })
          .from(
            lines,
            {
              yPercent: 108,
              duration: 0.65,
              stagger: 0.08,
              clearProps: 'transform',
            },
            '-=0.25',
          )
      }

      if (shouldAnimateElement(wordmarkRef.current)) {
        gsap.from(wordmarkRef.current, {
          y: 22,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: wordmarkRef.current,
            start: 'top 92%',
            once: true,
          },
        })
      }
    }, footerRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <footer ref={footerRef} className="footer" inert={inert}>
      <div className="container">
        <div ref={headerRef} className="footer__header">
          <span className="type-label">{FOOTER_CONTENT.eyebrow}</span>
          <span className="type-label">{FOOTER_CONTENT.secondaryLabel}</span>
        </div>

        <div className="editorial-grid footer__main">
          <div className="footer__brand-col">
            <p className="type-h2 footer__statement">
              {FOOTER_CONTENT.statementLines.map((line, index) => (
                <span key={line.text} className="footer__line-mask">
                  <span
                    ref={(el) => {
                      lineRefs.current[index] = el
                    }}
                    className={`footer__line${line.muted ? ' footer__line--muted' : ''}`}
                  >
                    {line.text}
                    {index < FOOTER_CONTENT.statementLines.length - 1 ? ' ' : null}
                  </span>
                </span>
              ))}
            </p>
            <span className="type-label">{FOOTER_CONTENT.metadata}</span>
          </div>

          <div className="footer__nav-col">
            <nav className="footer__nav-group" aria-labelledby="footer-explore-heading">
              <h2 id="footer-explore-heading" className="type-label">
                {FOOTER_CONTENT.exploreHeading}
              </h2>
              <ul className="footer__nav-list">
                {FOOTER_CONTENT.exploreLinks.map((link) => (
                  <li key={link.id}>
                    <a href={link.href} className="footer__nav-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="footer__nav-group" aria-labelledby="footer-connect-heading">
              <h2 id="footer-connect-heading" className="type-label">
                {FOOTER_CONTENT.connectHeading}
              </h2>
              <ul className="footer__nav-list">
                {FOOTER_CONTENT.connectLinks.map((link) => (
                  <li key={link.id}>
                    <a href={link.href} className="footer__nav-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="footer__wordmark-wrap" aria-hidden="true">
          <span ref={wordmarkRef} className="footer__wordmark">
            {FOOTER_CONTENT.brand.name}
            <span className="footer__wordmark-accent">{FOOTER_CONTENT.brand.accentMark}</span>
          </span>
        </div>

        <div className="footer__utility">
          <p className="type-label footer__copyright">
            © {currentYear} {FOOTER_CONTENT.brand.name}
            {FOOTER_CONTENT.brand.accentMark}
          </p>

          <a
            href={FOOTER_CONTENT.backToTop.href}
            aria-label={FOOTER_CONTENT.backToTop.ariaLabel}
            className="type-label footer__back-to-top"
          >
            <span>{FOOTER_CONTENT.backToTop.label}</span>
            <span className="footer__back-to-top-glyph" aria-hidden="true">
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
