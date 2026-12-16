import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  CONTACT_CONTENT,
  NOT_SURE_YET_ID,
  submitProjectInquiry,
  type InquirySubmissionResult,
} from '@/data/contact'
import './Contact.css'

gsap.registerPlugin(ScrollTrigger)

interface FormValues {
  fullName: string
  email: string
  company: string
  services: string[]
  description: string
}

interface FormErrors {
  fullName?: string
  email?: string
  description?: string
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  company: '',
  services: [],
  description: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.fullName.trim()) {
    errors.fullName = CONTACT_CONTENT.fields.fullName.requiredError
  }

  const trimmedEmail = values.email.trim()
  if (!trimmedEmail) {
    errors.email = CONTACT_CONTENT.fields.email.requiredError
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = CONTACT_CONTENT.fields.email.invalidError
  }

  if (!values.description.trim()) {
    errors.description = CONTACT_CONTENT.fields.description.requiredError
  }

  return errors
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState<InquirySubmissionResult | null>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const introRef = useRef<HTMLDivElement>(null)
  const formHeadingRef = useRef<HTMLHeadingElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)
  const hasToggledMotionRef = useRef(false)

  const fullNameInputRef = useRef<HTMLInputElement>(null)
  const emailInputRef = useRef<HTMLInputElement>(null)
  const descriptionInputRef = useRef<HTMLTextAreaElement>(null)
  const pendingFocusFieldRef = useRef<keyof FormErrors | null>(null)

  useEffect(() => {
    const targetField = pendingFocusFieldRef.current
    if (!targetField) return
    pendingFocusFieldRef.current = null

    if (targetField === 'fullName') {
      fullNameInputRef.current?.focus()
    } else if (targetField === 'email') {
      emailInputRef.current?.focus()
    } else if (targetField === 'description') {
      descriptionInputRef.current?.focus()
    }
  }, [errors])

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
              stagger: 0.09,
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

      if (shouldAnimateElement(formHeadingRef.current)) {
        gsap.from(formHeadingRef.current, {
          y: 14,
          opacity: 0,
          duration: 0.5,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: formHeadingRef.current,
            start: 'top 85%',
            once: true,
          },
        })
      }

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

  const handleFieldChange = (field: 'fullName' | 'email' | 'company' | 'description', value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (field !== 'company' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (submissionResult) {
      setSubmissionResult(null)
    }
  }

  const handleServiceToggle = (serviceId: string) => {
    setValues((prev) => {
      const exists = prev.services.includes(serviceId)
      if (serviceId === NOT_SURE_YET_ID) {
        return {
          ...prev,
          services: exists ? [] : [NOT_SURE_YET_ID],
        }
      }

      const withoutExclusive = prev.services.filter((id) => id !== NOT_SURE_YET_ID)
      return {
        ...prev,
        services: exists
          ? withoutExclusive.filter((id) => id !== serviceId)
          : [...withoutExclusive, serviceId],
      }
    })

    if (submissionResult) {
      setSubmissionResult(null)
    }
  }

  const getFirstInvalidField = (validationErrors: FormErrors): keyof FormErrors | null => {
    if (validationErrors.fullName) return 'fullName'
    if (validationErrors.email) return 'email'
    if (validationErrors.description) return 'description'
    return null
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const validationErrors = validateForm(values)
    if (Object.keys(validationErrors).length > 0) {
      pendingFocusFieldRef.current = getFirstInvalidField(validationErrors)
      setErrors(validationErrors)
      setSubmissionResult(null)
      return
    }

    pendingFocusFieldRef.current = null
    setErrors({})
    setIsSubmitting(true)

    try {
      const result = await submitProjectInquiry({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        company: values.company.trim(),
        services: values.services,
        description: values.description.trim(),
      })
      setSubmissionResult(result)
      if (result.status === 'success') {
        setValues(INITIAL_VALUES)
      }
    } catch {
      setSubmissionResult({
        status: 'network_error',
        message: CONTACT_CONTENT.submission.networkErrorMessage,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-surface="light"
      className="section contact"
      aria-labelledby="contact-headline"
    >
      <div className="container">
        <div ref={headerRef} className="contact__header">
          <span className="type-label">{CONTACT_CONTENT.eyebrow}</span>
          <span className="type-label">{CONTACT_CONTENT.secondaryLabel}</span>
        </div>

        <div className="editorial-grid contact__grid">
          <div className="contact__intro-col">
            <h2 id="contact-headline" className="type-display contact__headline">
              {CONTACT_CONTENT.headlineLines.map((line, index) => (
                <span key={line.text} className="contact__line-mask">
                  <span
                    ref={(el) => {
                      lineRefs.current[index] = el
                    }}
                    className={`contact__line${line.muted ? ' contact__line--muted' : ''}`}
                  >
                    {line.text}
                    {index < CONTACT_CONTENT.headlineLines.length - 1 ? ' ' : null}
                  </span>
                </span>
              ))}
            </h2>

            <div ref={introRef} className="contact__intro-col">
              <p className="type-lead contact__intro">{CONTACT_CONTENT.intro}</p>
              <p className="type-body contact__note">{CONTACT_CONTENT.editorialNote}</p>
            </div>
          </div>

          <div className="contact__form-col">
            <h3 ref={formHeadingRef} className="type-h3">
              {CONTACT_CONTENT.formHeading}
            </h3>

            <form className="contact__form" noValidate onSubmit={handleSubmit}>
              <div className="contact__fields contact__fields--two-col">
                <div className="contact__field">
                  <label htmlFor="contact-full-name" className="contact__label">
                    {CONTACT_CONTENT.fields.fullName.label}
                    <span className="contact__required" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    ref={fullNameInputRef}
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={CONTACT_CONTENT.fields.fullName.placeholder}
                    value={values.fullName}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'contact-full-name-error' : undefined}
                    className="contact__input"
                    onChange={(event) => handleFieldChange('fullName', event.target.value)}
                  />
                  {errors.fullName ? (
                    <p id="contact-full-name-error" className="contact__error">
                      {errors.fullName}
                    </p>
                  ) : null}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-email" className="contact__label">
                    {CONTACT_CONTENT.fields.email.label}
                    <span className="contact__required" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    ref={emailInputRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={CONTACT_CONTENT.fields.email.placeholder}
                    value={values.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="contact__input"
                    onChange={(event) => handleFieldChange('email', event.target.value)}
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="contact__error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="contact__field">
                <div className="contact__label-row">
                  <label htmlFor="contact-company" className="contact__label">
                    {CONTACT_CONTENT.fields.company.label}
                  </label>
                  <span className="contact__optional">
                    {CONTACT_CONTENT.fields.company.optionalTag}
                  </span>
                </div>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder={CONTACT_CONTENT.fields.company.placeholder}
                  value={values.company}
                  className="contact__input"
                  onChange={(event) => handleFieldChange('company', event.target.value)}
                />
              </div>

              <fieldset className="contact__fieldset">
                <legend className="contact__legend">
                  <span className="contact__label-row">
                    <span className="contact__label">
                      {CONTACT_CONTENT.fields.services.legend}
                    </span>
                    <span className="contact__optional">
                      {CONTACT_CONTENT.fields.services.optionalTag}
                    </span>
                  </span>
                </legend>

                <div className="contact__checkbox-grid">
                  {CONTACT_CONTENT.serviceOptions.map((option) => {
                    const isChecked = values.services.includes(option.id)
                    return (
                      <label
                        key={option.id}
                        className={`contact__checkbox-label${
                          isChecked ? ' contact__checkbox-label--checked' : ''
                        }`}
                      >
                        <input
                          type="checkbox"
                          name="services"
                          value={option.id}
                          checked={isChecked}
                          className="contact__checkbox-input"
                          onChange={() => handleServiceToggle(option.id)}
                        />
                        <span className="contact__checkbox-mark" aria-hidden="true">
                          {isChecked ? '✓' : ''}
                        </span>
                        <span>{option.label}</span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <div className="contact__field">
                <label htmlFor="contact-description" className="contact__label">
                  {CONTACT_CONTENT.fields.description.label}
                  <span className="contact__required" aria-hidden="true">
                    *
                  </span>
                </label>
                <textarea
                  ref={descriptionInputRef}
                  id="contact-description"
                  name="description"
                  required
                  rows={4}
                  placeholder={CONTACT_CONTENT.fields.description.placeholder}
                  value={values.description}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'contact-description-error' : undefined}
                  className="contact__textarea"
                  onChange={(event) => handleFieldChange('description', event.target.value)}
                />
                {errors.description ? (
                  <p id="contact-description-error" className="contact__error">
                    {errors.description}
                  </p>
                ) : null}
              </div>

              <div className="contact__actions">
                <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
                  {isSubmitting ? CONTACT_CONTENT.submittingLabel : CONTACT_CONTENT.submitLabel}
                </button>

                {submissionResult ? (
                  <p
                    className={`contact__status${
                      submissionResult.status !== 'unconfigured' &&
                      submissionResult.status !== 'success'
                        ? ' contact__status--error'
                        : ''
                    }`}
                    role={
                      submissionResult.status !== 'unconfigured' &&
                      submissionResult.status !== 'success'
                        ? 'alert'
                        : 'status'
                    }
                    aria-live={
                      submissionResult.status !== 'unconfigured' &&
                      submissionResult.status !== 'success'
                        ? 'assertive'
                        : 'polite'
                    }
                  >
                    {submissionResult.message}
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </div>

        <div ref={footerRef} className="contact__footer">
          <p className="type-h3">{CONTACT_CONTENT.closingStatement}</p>
          <span className="type-label">{CONTACT_CONTENT.metadata}</span>
        </div>
      </div>
    </section>
  )
}
