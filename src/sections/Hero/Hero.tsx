import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { HERO_CONTENT } from '@/data/hero'
import './Hero.css'

export interface HeroProps {
  pendingNotice?: string | null
  onExploreWork?: () => void
}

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

function PlayIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M4 2.5L11.5 7L4 11.5V2.5Z" fill="currentColor" />
    </svg>
  )
}

export function Hero({ pendingNotice, onExploreWork }: HeroProps) {
  const [localNotice, setLocalNotice] = useState<string | null>(null)

  const heroRef = useRef<HTMLElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)
  const scrollGlyphRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!localNotice) return
    const timer = window.setTimeout(() => setLocalNotice(null), 5000)
    return () => window.clearTimeout(timer)
  }, [localNotice])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let scrollTween: gsap.core.Tween | null = null
    let isHeroVisible = true

    const syncScrollTween = () => {
      if (!scrollTween) return
      if (isHeroVisible && !document.hidden) {
        scrollTween.play()
      } else {
        scrollTween.pause()
      }
    }

    const ctx = gsap.context(() => {
      const lines = lineRefs.current.filter((el): el is HTMLSpanElement => el !== null)
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

      timeline
        .from(mediaRef.current, {
          scale: 1.06,
          duration: 1.15,
          clearProps: 'transform',
        })
        .from(
          eyebrowRef.current,
          {
            y: 14,
            autoAlpha: 0,
            duration: 0.5,
            clearProps: 'all',
          },
          '-=0.95',
        )
        .from(
          lines,
          {
            yPercent: 108,
            duration: 0.72,
            stagger: 0.09,
            clearProps: 'transform',
          },
          '-=0.35',
        )
        .from(
          [descriptionRef.current, actionsRef.current, footerRef.current],
          {
            y: 16,
            autoAlpha: 0,
            duration: 0.55,
            stagger: 0.08,
            clearProps: 'all',
          },
          '-=0.45',
        )

      if (scrollGlyphRef.current) {
        scrollTween = gsap.to(scrollGlyphRef.current, {
          y: 4,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          paused: document.hidden,
        })
      }
    }, heroRef)

    const observer = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0]?.isIntersecting ?? true
        syncScrollTween()
      },
      { threshold: 0.05 },
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    document.addEventListener('visibilitychange', syncScrollTween)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncScrollTween)
      ctx.revert()
    }
  }, [])

  const handlePrimaryClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!HERO_CONTENT.primaryCta.implemented) {
      event.preventDefault()
      setLocalNotice(HERO_CONTENT.primaryCta.pendingMessage)
    }
    onExploreWork?.()
  }

  const handleShowreelClick = () => {
    if (!HERO_CONTENT.showreel.videoSrc) {
      setLocalNotice(HERO_CONTENT.showreel.pendingMessage)
    }
  }

  const handleScrollExploreClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!HERO_CONTENT.scrollTarget.implemented) {
      event.preventDefault()
      setLocalNotice(HERO_CONTENT.scrollTarget.pendingMessage)
    }
  }

  const activeNotice = localNotice ?? pendingNotice

  return (
    <section ref={heroRef} id="home" className="hero" aria-labelledby="hero-headline">
      <div ref={mediaRef} className="hero__media" aria-hidden="true">
        <picture>
          <source
            type="image/webp"
            srcSet={HERO_CONTENT.media.webpSrcSet}
            sizes={HERO_CONTENT.media.sizes}
          />
          <img
            src={HERO_CONTENT.media.src}
            srcSet={HERO_CONTENT.media.srcSet}
            sizes={HERO_CONTENT.media.sizes}
            width={HERO_CONTENT.media.width}
            height={HERO_CONTENT.media.height}
            alt={HERO_CONTENT.media.alt}
            className="hero__media-img"
            fetchPriority="high"
            decoding="sync"
          />
        </picture>
      </div>

      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__content">
        <div ref={eyebrowRef} className="hero__eyebrow">
          <span className="hero__eyebrow-mark" aria-hidden="true" />
          <span className="type-label">{HERO_CONTENT.eyebrow}</span>
        </div>

        <h1 id="hero-headline" className="type-display hero__headline">
          {HERO_CONTENT.headlineLines.map((line, index) => (
            <span key={line.text} className="hero__line-mask">
              <span
                ref={(el) => {
                  lineRefs.current[index] = el
                }}
                className="hero__line"
              >
                {line.text}
                {line.accentPunctuation && 'punctuation' in line ? (
                  <span className="hero__accent">{line.punctuation}</span>
                ) : null}
                {index < HERO_CONTENT.headlineLines.length - 1 ? ' ' : null}
              </span>
            </span>
          ))}
        </h1>

        <p ref={descriptionRef} className="type-lead hero__description">
          {HERO_CONTENT.description}
        </p>

        <div ref={actionsRef} className="hero__actions">
          <a
            href={HERO_CONTENT.primaryCta.href}
            className="btn btn--primary"
            onClick={handlePrimaryClick}
          >
            {HERO_CONTENT.primaryCta.label}
            <ArrowUpRightIcon />
          </a>

          <button type="button" className="hero__showreel-btn" onClick={handleShowreelClick}>
            <span className="hero__showreel-circle" aria-hidden="true">
              <PlayIcon />
            </span>
            <span>{HERO_CONTENT.showreel.label}</span>
          </button>
        </div>

        <div className="hero__pending-slot" role="status" aria-live="polite">
          {activeNotice ? <p className="hero__pending-note">{activeNotice}</p> : null}
        </div>
      </div>

      <div ref={footerRef} className="hero__footer">
        <div className="container hero__footer-inner">
          <span className="type-label">{HERO_CONTENT.metadata}</span>
          <a
            href={HERO_CONTENT.scrollTarget.href}
            className="type-label hero__scroll"
            onClick={handleScrollExploreClick}
          >
            <span>{HERO_CONTENT.scrollLabel}</span>
            <span ref={scrollGlyphRef} className="hero__scroll-glyph" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
