import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ABOUT_CONTENT } from '@/data/about'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const mediaFrameRef = useRef<HTMLDivElement>(null)
  const textGroupRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) {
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

      gsap.from(mediaFrameRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: mediaFrameRef.current,
          start: 'top 84%',
          once: true,
        },
      })

      gsap.from(textGroupRef.current, {
        y: 18,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: textGroupRef.current,
          start: 'top 85%',
          once: true,
        },
      })
    }, sectionRef)

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        ctx.revert()
      }
    }

    motionQuery.addEventListener('change', handleMotionChange)

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      data-surface="light"
      className="section about"
      aria-labelledby="about-headline"
    >
      <div className="container">
        <div ref={headerRef} className="about__header">
          <span className="type-label">{ABOUT_CONTENT.eyebrow}</span>
          <span className="type-label">{ABOUT_CONTENT.secondaryLabel}</span>
        </div>

        <h2 id="about-headline" className="type-display about__headline">
          {ABOUT_CONTENT.headlineLines.map((line, index) => (
            <span key={line.text} className="about__line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[index] = el
                }}
                className={`about__line${line.muted ? ' about__line--muted' : ''}`}
              >
                {line.text}
                {index < ABOUT_CONTENT.headlineLines.length - 1 ? ' ' : null}
              </span>
            </span>
          ))}
        </h2>

        <div className="editorial-grid about__grid">
          <div className="about__media-col">
            <figure className="about__figure">
              <div ref={mediaFrameRef} className="about__media-frame">
                <picture>
                  <source
                    type="image/webp"
                    srcSet={ABOUT_CONTENT.image.webpSrcSet}
                    sizes={ABOUT_CONTENT.image.sizes}
                  />
                  <img
                    src={ABOUT_CONTENT.image.src}
                    srcSet={ABOUT_CONTENT.image.srcSet}
                    sizes={ABOUT_CONTENT.image.sizes}
                    width={ABOUT_CONTENT.image.width}
                    height={ABOUT_CONTENT.image.height}
                    alt={ABOUT_CONTENT.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="about__image"
                  />
                </picture>
              </div>
              <figcaption className="type-label about__caption">
                {ABOUT_CONTENT.image.caption}
              </figcaption>
            </figure>
          </div>

          <div className="about__copy-col">
            <div ref={textGroupRef} className="about__paragraphs">
              <h3 className="type-h3 about__supporting-heading">
                {ABOUT_CONTENT.supportingHeading}
              </h3>

              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph} className="type-body">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about__cta-group">
              <a href={ABOUT_CONTENT.cta.href} className="link-arrow about__cta">
                <span>{ABOUT_CONTENT.cta.label}</span>
                <span className="link-arrow__glyph" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="about__footer">
          <span className="type-label">{ABOUT_CONTENT.metadata}</span>
        </div>
      </div>
    </section>
  )
}
