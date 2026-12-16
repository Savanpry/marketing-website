import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROCESS_CONTENT } from '@/data/process'
import './Process.css'

gsap.registerPlugin(ScrollTrigger)

export function Process() {
  const [activeStageIndex, setActiveStageIndex] = useState(0)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const introRef = useRef<HTMLDivElement>(null)
  const stageRefs = useRef<(HTMLLIElement | null)[]>([])
  const footerRef = useRef<HTMLDivElement>(null)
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
    const ctx = gsap.context(() => {
      stageRefs.current.forEach((stageEl, index) => {
        if (!stageEl) return
        ScrollTrigger.create({
          trigger: stageEl,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveStageIndex(index),
          onEnterBack: () => setActiveStageIndex(index),
        })
      })
    }, sectionRef)

    return () => ctx.revert()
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

      stageRefs.current.forEach((stageEl) => {
        if (!shouldAnimateElement(stageEl)) return
        gsap.from(stageEl, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: stageEl,
            start: 'top 84%',
            once: true,
          },
        })
      })

      if (shouldAnimateElement(footerRef.current)) {
        gsap.from(footerRef.current, {
          y: 16,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 88%',
            once: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  const activeStage = PROCESS_CONTENT.stages[activeStageIndex] ?? PROCESS_CONTENT.stages[0]
  const progressScale = (activeStageIndex + 1) / PROCESS_CONTENT.stages.length

  return (
    <section
      ref={sectionRef}
      id="process"
      className="section process"
      aria-labelledby="process-headline"
    >
      <div className="container">
        <div ref={headerRef} className="process__header">
          <span className="type-label">{PROCESS_CONTENT.eyebrow}</span>
          <span className="type-label">{PROCESS_CONTENT.secondaryLabel}</span>
        </div>

        <div className="editorial-grid process__intro-grid">
          <div className="process__headline-col">
            <h2 id="process-headline" className="type-display process__headline">
              {PROCESS_CONTENT.headlineLines.map((line, index) => (
                <span key={line.text} className="process__line-mask">
                  <span
                    ref={(el) => {
                      lineRefs.current[index] = el
                    }}
                    className={`process__line${line.muted ? ' process__line--muted' : ''}`}
                  >
                    {line.text}
                    {index < PROCESS_CONTENT.headlineLines.length - 1 ? ' ' : null}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <div ref={introRef} className="process__intro-col">
            <p className="type-lead process__intro">{PROCESS_CONTENT.intro}</p>
          </div>
        </div>

        <div className="editorial-grid process__layout">
          <div className="process__index-col" aria-hidden="true">
            <div className="process__index-number">{activeStage.number}</div>
            <div className="process__progress-track">
              <div
                className="process__progress-fill"
                style={{ transform: `scaleX(${progressScale})` }}
              />
            </div>
            <div className="process__index-meta">
              <span className="type-label">
                STAGE {activeStage.number} OF 0{PROCESS_CONTENT.stages.length}
              </span>
              <span className="type-label">{activeStage.label}</span>
            </div>
          </div>

          <div className="process__list-col">
            <ol className="process__list">
              {PROCESS_CONTENT.stages.map((stage, index) => {
                const isActive = index === activeStageIndex
                return (
                  <li
                    key={stage.id}
                    ref={(el) => {
                      stageRefs.current[index] = el
                    }}
                    className={`process__stage${isActive ? ' process__stage--active' : ''}`}
                  >
                    <div className="process__stage-meta">
                      <span className="process__stage-number">{stage.number}</span>
                      <span className="type-label">{stage.label}</span>
                    </div>

                    <div className="process__stage-body">
                      <h3 className="type-h2 process__stage-title">{stage.title}</h3>
                      <p className="type-body process__stage-desc">{stage.description}</p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>

        <div ref={footerRef} className="process__footer">
          <p className="type-h3 process__closing">{PROCESS_CONTENT.closingStatement}</p>
          <span className="type-label">{PROCESS_CONTENT.metadata}</span>
        </div>
      </div>
    </section>
  )
}
