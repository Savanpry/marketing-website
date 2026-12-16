import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SERVICES_CONTENT, type ServiceItem } from '@/data/services'
import './Services.css'

gsap.registerPlugin(ScrollTrigger)

function ArrowUpRightIcon() {
  return (
    <svg
      className="btn__icon btn__icon--arrow"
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

function ServiceMediaFrame({
  service,
  frameRef,
}: {
  service: ServiceItem
  frameRef: React.RefObject<HTMLDivElement | null>
}) {
  return (
    <div ref={frameRef} className="services__media-frame">
      <picture key={service.id}>
        <source
          type="image/webp"
          srcSet={service.media.webpSrcSet}
          sizes={service.media.sizes}
        />
        <img
          src={service.media.src}
          srcSet={service.media.srcSet}
          sizes={service.media.sizes}
          width={service.media.width}
          height={service.media.height}
          alt={service.media.alt}
          loading="lazy"
          decoding="async"
          className="services__media-img"
        />
      </picture>
    </div>
  )
}

export function Services() {
  const [activeId, setActiveId] = useState<string>(SERVICES_CONTENT.services[0].id)
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  )
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const introRef = useRef<HTMLDivElement>(null)
  const previewColRef = useRef<HTMLDivElement>(null)
  const mediaFrameRef = useRef<HTMLDivElement>(null)
  const previousActiveIdRef = useRef<string>(activeId)
  const previousIsDesktopRef = useRef<boolean>(isDesktop)

  const activeService =
    SERVICES_CONTENT.services.find((service) => service.id === activeId) ??
    SERVICES_CONTENT.services[0]

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const handleDesktopChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches)
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }

    desktopQuery.addEventListener('change', handleDesktopChange)
    motionQuery.addEventListener('change', handleMotionChange)

    return () => {
      desktopQuery.removeEventListener('change', handleDesktopChange)
      motionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) {
      return
    }

    const ctx = gsap.context(() => {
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
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  useEffect(() => {
    if (!isDesktop || prefersReducedMotion || !previewColRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.from(previewColRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: previewColRef.current,
          start: 'top 84%',
          once: true,
        },
      })
    }, previewColRef)

    return () => ctx.revert()
  }, [isDesktop, prefersReducedMotion])

  useEffect(() => {
    const activeChanged = previousActiveIdRef.current !== activeId
    const desktopChanged = previousIsDesktopRef.current !== isDesktop

    if (!activeChanged && !desktopChanged) {
      return
    }

    previousIsDesktopRef.current = isDesktop
    const refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    if (!activeChanged) {
      return () => window.cancelAnimationFrame(refreshFrame)
    }

    previousActiveIdRef.current = activeId

    if (prefersReducedMotion || !mediaFrameRef.current) {
      return () => window.cancelAnimationFrame(refreshFrame)
    }

    const tween = gsap.fromTo(
      mediaFrameRef.current,
      { opacity: 0.35, scale: 1.03 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.32,
        ease: 'power2.out',
        overwrite: 'auto',
        clearProps: 'transform,opacity',
      },
    )

    return () => {
      window.cancelAnimationFrame(refreshFrame)
      tween.kill()
    }
  }, [activeId, isDesktop, prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      id="services"
      className="section services"
      aria-labelledby="services-headline"
    >
      <div className="container">
        <div ref={headerRef} className="services__header">
          <span className="type-label">{SERVICES_CONTENT.eyebrow}</span>
          <span className="type-label">{SERVICES_CONTENT.secondaryLabel}</span>
        </div>

        <div className="editorial-grid services__intro-grid">
          <div className="services__headline-col">
            <h2 id="services-headline" className="type-display services__headline">
              {SERVICES_CONTENT.headlineLines.map((line, index) => (
                <span key={line.text} className="services__line-mask">
                  <span
                    ref={(el) => {
                      lineRefs.current[index] = el
                    }}
                    className={`services__line${line.muted ? ' services__line--muted' : ''}`}
                  >
                    {line.text}
                    {index < SERVICES_CONTENT.headlineLines.length - 1 ? ' ' : null}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <div ref={introRef} className="services__intro-col">
            <p className="type-lead services__intro">{SERVICES_CONTENT.intro}</p>
          </div>
        </div>

        <div className="editorial-grid services__layout">
          <div className="services__list-col services__list">
            {SERVICES_CONTENT.services.map((service) => {
              const isActive = service.id === activeService.id
              const buttonId = `service-trigger-${service.id}`
              const panelId = `service-panel-${service.id}`

              return (
                <div
                  key={service.id}
                  className={`services__item${isActive ? ' services__item--active' : ''}`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    className="services__trigger"
                    onClick={() => setActiveId(service.id)}
                  >
                    <span className="services__trigger-main">
                      <span className="services__number">{service.number}</span>
                      <span className="services__title">{service.title}</span>
                    </span>
                    <span className="services__indicator" aria-hidden="true" />
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isActive}
                    className="services__panel"
                  >
                    <p className="type-body services__description">{service.description}</p>

                    <ul className="services__capabilities">
                      {service.capabilities.map((capability) => (
                        <li key={capability} className="services__capability">
                          {capability}
                        </li>
                      ))}
                    </ul>

                    {!isDesktop && isActive ? (
                      <ServiceMediaFrame service={service} frameRef={mediaFrameRef} />
                    ) : null}
                  </div>
                </div>
              )
            })}
          </div>

          {isDesktop ? (
            <div ref={previewColRef} className="services__preview-col">
              <ServiceMediaFrame service={activeService} frameRef={mediaFrameRef} />
              <div className="services__preview-meta">
                <span className="type-label">
                  {activeService.number} — {activeService.title}
                </span>
                <span className="type-label">DISCIPLINE PREVIEW</span>
              </div>
            </div>
          ) : null}
        </div>

        <div className="services__closing">
          <div className="services__closing-cta">
            <div className="services__closing-row">
              <span className="type-h3">{SERVICES_CONTENT.closing.prompt}</span>
              <a href={SERVICES_CONTENT.closing.href} className="btn btn--secondary">
                {SERVICES_CONTENT.closing.ctaLabel}
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>

          <span className="type-label">{SERVICES_CONTENT.closing.metadata}</span>
        </div>
      </div>
    </section>
  )
}
