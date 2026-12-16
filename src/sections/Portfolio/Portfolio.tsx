import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PORTFOLIO_CONTENT, type PortfolioProject } from '@/data/portfolio'
import './Portfolio.css'

gsap.registerPlugin(ScrollTrigger)

function getAspectClass(project: PortfolioProject) {
  if (project.aspectRatio === '3 / 4') return 'portfolio__media-frame--3-4'
  if (project.aspectRatio === '4 / 3') return 'portfolio__media-frame--4-3'
  return 'portfolio__media-frame--16-9'
}

export function Portfolio() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const introRef = useRef<HTMLDivElement>(null)
  const projectRefs = useRef<(HTMLElement | null)[]>([])
  const hasToggledMotionRef = useRef(false)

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
            start: 'top 85%',
            once: true,
          },
        })

        introTimeline
          .from(headerRef.current, {
            y: 14,
            opacity: 0,
            duration: 0.45,
            clearProps: 'all',
          })
          .from(
            lines,
            {
              yPercent: 108,
              duration: 0.7,
              stagger: 0.1,
              clearProps: 'transform',
            },
            '-=0.25',
          )
          .from(
            introRef.current,
            {
              y: 16,
              opacity: 0,
              duration: 0.55,
              clearProps: 'all',
            },
            '-=0.45',
          )
      }

      projectRefs.current.forEach((figure) => {
        if (!shouldAnimateElement(figure)) return
        gsap.from(figure, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: figure,
            start: 'top 84%',
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      id="work"
      data-surface="light"
      className="section portfolio"
      aria-labelledby="portfolio-headline"
    >
      <div className="container">
        <div ref={headerRef} className="portfolio__header">
          <span className="type-label">{PORTFOLIO_CONTENT.eyebrow}</span>
          <span className="type-label">{PORTFOLIO_CONTENT.secondaryLabel}</span>
        </div>

        <div className="editorial-grid portfolio__intro-grid">
          <div className="portfolio__headline-col">
            <h2 id="portfolio-headline" className="type-display portfolio__headline">
              {PORTFOLIO_CONTENT.headlineLines.map((line, index) => (
                <span key={line.text} className="portfolio__line-mask">
                  <span
                    ref={(el) => {
                      lineRefs.current[index] = el
                    }}
                    className={`portfolio__line${line.muted ? ' portfolio__line--muted' : ''}`}
                  >
                    {line.text}
                    {index < PORTFOLIO_CONTENT.headlineLines.length - 1 ? ' ' : null}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <div ref={introRef} className="portfolio__intro-col">
            <p className="type-lead portfolio__intro">{PORTFOLIO_CONTENT.intro}</p>
          </div>
        </div>

        <div className="editorial-grid portfolio__gallery">
          {PORTFOLIO_CONTENT.projects.map((project, index) => (
            <figure
              key={project.id}
              ref={(el) => {
                projectRefs.current[index] = el
              }}
              className={`portfolio__item portfolio__item--${project.layout}`}
            >
              <div className={`portfolio__media-frame ${getAspectClass(project)}`}>
                <picture>
                  <source
                    type="image/webp"
                    srcSet={project.media.webpSrcSet}
                    sizes={project.media.sizes}
                  />
                  <img
                    src={project.media.src}
                    srcSet={project.media.srcSet}
                    sizes={project.media.sizes}
                    width={project.media.width}
                    height={project.media.height}
                    alt={project.media.alt}
                    loading="lazy"
                    decoding="async"
                    className="portfolio__image"
                  />
                </picture>
              </div>

              <figcaption className="portfolio__caption">
                <div className="portfolio__caption-meta">
                  <span className="portfolio__caption-id">
                    <span className="type-label">{project.number}</span>
                    <span className="type-label">{project.discipline}</span>
                  </span>
                  <span className="type-label portfolio__status">{project.statusLabel}</span>
                </div>
                <h3 className="type-h3 portfolio__title">{project.title}</h3>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="portfolio__footer">
          <span className="type-label">{PORTFOLIO_CONTENT.metadata}</span>
        </div>
      </div>
    </section>
  )
}
