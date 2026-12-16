import './DesignSystemPreview.css'

interface SwatchItem {
  name: string
  hex: string
  token: string
  usage: string
}

interface SpacingItem {
  token: string
  rem: string
  px: string
}

const COLOR_SWATCHES: SwatchItem[] = [
  {
    name: 'Obsidian',
    hex: '#0D0D0D',
    token: '--color-bg',
    usage: 'Primary dark studio canvas',
  },
  {
    name: 'Charcoal',
    hex: '#181818',
    token: '--color-surface',
    usage: 'Secondary surface and cards',
  },
  {
    name: 'Alabaster',
    hex: '#F5F3EE',
    token: '--color-text',
    usage: 'Primary text and light editorial canvas',
  },
  {
    name: 'Ash',
    hex: '#A1A1A1',
    token: '--color-text-muted',
    usage: 'Secondary copy, metadata, captions',
  },
  {
    name: 'Acid Lime',
    hex: '#D4FF3F',
    token: '--color-accent',
    usage: 'Intentional focal accent and primary CTA',
  },
]

const SPACING_SCALE: SpacingItem[] = [
  { token: '--space-1', rem: '0.25rem', px: '4px' },
  { token: '--space-2', rem: '0.5rem', px: '8px' },
  { token: '--space-3', rem: '0.75rem', px: '12px' },
  { token: '--space-4', rem: '1rem', px: '16px' },
  { token: '--space-5', rem: '1.5rem', px: '24px' },
  { token: '--space-6', rem: '2rem', px: '32px' },
  { token: '--space-7', rem: '3rem', px: '48px' },
  { token: '--space-8', rem: '4.5rem', px: '72px' },
  { token: '--space-9', rem: '6.5rem', px: '104px' },
  { token: '--space-10', rem: '9rem', px: '144px' },
]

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
    <svg
      className="btn__icon btn__icon--play"
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path d="M3.5 2.5L11.5 7L3.5 11.5V2.5Z" fill="currentColor" />
    </svg>
  )
}

export function DesignSystemPreview() {
  return (
    <main id="app">
      <header className="preview-header">
        <div className="container">
          <div className="preview-meta">
            <span className="type-label">Phase 02 — Review Artifact</span>
            <span className="type-label">Visual Identity &amp; Design System</span>
          </div>
          <h1 className="type-display">Editorial System</h1>
          <p className="type-lead" style={{ maxWidth: '42rem', marginTop: 'var(--space-5)' }}>
            Foundational color tokens, fluid Swiss-inspired typography, asymmetric grid primitives,
            and minimal interactive states prepared for external design approval.
          </p>
        </div>
      </header>

      <section className="preview-band" aria-labelledby="colors-heading">
        <div className="container">
          <div className="preview-band__header">
            <span className="type-label">01 / Color System</span>
            <h2 id="colors-heading" className="type-h2">
              Palette &amp; Semantic Tokens
            </h2>
          </div>

          <div className="swatch-grid">
            {COLOR_SWATCHES.map((swatch) => (
              <article key={swatch.token} className="swatch-card">
                <div
                  className="swatch-card__tone"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <div className="swatch-card__body">
                  <div className="swatch-card__hex">
                    {swatch.name} — {swatch.hex}
                  </div>
                  <div className="swatch-card__token">{swatch.token}</div>
                  <p className="type-body" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                    {swatch.usage}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="preview-band" aria-labelledby="typography-heading">
        <div className="container">
          <div className="preview-band__header">
            <span className="type-label">02 / Typography System</span>
            <h2 id="typography-heading" className="type-h2">
              Space Grotesk &amp; Inter
            </h2>
          </div>

          <div className="type-specimen-list">
            <div className="type-specimen">
              <div className="type-specimen__meta">
                <span className="type-label">Display — .type-display</span>
                <span className="type-label">clamp(3.25rem, 8.2vw + 0.75rem, 8.25rem) / 0.92</span>
              </div>
              <p className="type-display">Frame Every Second</p>
            </div>

            <div className="type-specimen">
              <div className="type-specimen__meta">
                <span className="type-label">Multiline Display — .type-display--stacked</span>
                <span className="type-label">Weight 600 / -0.045em Tracking</span>
              </div>
              <p className="type-display type-display--stacked">
                <span>Cinema</span>
                <span className="display-composition__muted">For Brands</span>
                <span>
                  In Motion<span className="display-composition__accent">.</span>
                </span>
              </p>
            </div>

            <div className="type-specimen">
              <div className="type-specimen__meta">
                <span className="type-label">Heading 1 — .type-h1</span>
                <span className="type-label">clamp(2.375rem, 4.2vw + 1rem, 4.75rem) / 1.06</span>
              </div>
              <p className="type-h1">Primary Page Heading</p>
            </div>

            <div className="type-specimen">
              <div className="type-specimen__meta">
                <span className="type-label">Heading 2 — .type-h2</span>
                <span className="type-label">clamp(1.75rem, 2.6vw + 0.75rem, 3.25rem) / 1.06</span>
              </div>
              <p className="type-h2">Section Editorial Heading</p>
            </div>

            <div className="type-specimen">
              <div className="type-specimen__meta">
                <span className="type-label">Heading 3 — .type-h3</span>
                <span className="type-label">clamp(1.25rem, 1.1vw + 0.85rem, 1.75rem) / 1.2</span>
              </div>
              <p className="type-h3">Subheading &amp; Module Title</p>
            </div>

            <div className="type-specimen">
              <div className="type-specimen__meta">
                <span className="type-label">Lead — .type-lead</span>
                <span className="type-label">clamp(1.125rem, 0.55vw + 0.95rem, 1.375rem) / 1.65</span>
              </div>
              <p className="type-lead" style={{ maxWidth: '48rem' }}>
                Supporting editorial lead copy calibrated for generous measure, calm vertical rhythm,
                and high legibility across wide cinema displays and compact viewports.
              </p>
            </div>

            <div className="type-specimen">
              <div className="type-specimen__meta">
                <span className="type-label">Body — .type-body</span>
                <span className="type-label">clamp(1rem, 0.25vw + 0.925rem, 1.125rem) / 1.55</span>
              </div>
              <p className="type-body" style={{ maxWidth: '44rem' }}>
                Standard body copy set in Inter with subtle negative tracking and balanced line
                length. Designed to sit comfortably alongside oversized Space Grotesk headlines
                without competing for visual dominance.
              </p>
            </div>

            <div className="type-specimen">
              <div className="type-specimen__meta">
                <span className="type-label">Labels &amp; Navigation</span>
                <span className="type-label">0.75rem / 0.875rem — Uppercase Tracking</span>
              </div>
              <div className="interactive-row">
                <span className="type-label">01 / Editorial Label</span>
                <span className="type-nav">Navigation Item</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="preview-band" aria-labelledby="interactive-heading">
        <div className="container">
          <div className="preview-band__header">
            <span className="type-label">03 / Interactive Foundations</span>
            <h2 id="interactive-heading" className="type-h2">
              Buttons, Links &amp; States
            </h2>
          </div>

          <div className="interactive-grid">
            <div className="interactive-panel">
              <span className="type-label">Button Hierarchy &amp; Iconography</span>
              <div className="interactive-row">
                <button type="button" className="btn btn--primary">
                  Primary Action
                  <ArrowUpRightIcon />
                </button>
                <button type="button" className="btn btn--secondary">
                  <PlayIcon />
                  Watch Reel
                </button>
                <button type="button" className="btn btn--secondary">
                  Secondary
                </button>
                <button type="button" className="btn btn--primary" disabled>
                  Disabled
                </button>
              </div>
            </div>

            <div className="interactive-panel">
              <span className="type-label">Editorial Links</span>
              <div className="interactive-row">
                <a
                  href="#interactive-heading"
                  className="link-editorial"
                  onClick={(e) => e.preventDefault()}
                >
                  Editorial Text Link
                </a>
                <a
                  href="#interactive-heading"
                  className="link-arrow"
                  onClick={(e) => e.preventDefault()}
                >
                  Explore Direction
                  <span className="link-arrow__glyph" aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="surfaces-heading" style={{ borderBottom: '1px solid var(--color-border)' }}>
        <div className="container" style={{ paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-6)' }}>
          <div className="preview-band__header" style={{ marginBottom: 0 }}>
            <span className="type-label">04 / Surface Contrast</span>
            <h2 id="surfaces-heading" className="type-h2">
              Dark &amp; Light Editorial Sections
            </h2>
          </div>
        </div>

        <div className="surface-split">
          <div className="surface-panel">
            <span className="type-label">Default Dark Surface (#0D0D0D)</span>
            <h3 className="type-h3">Dark Studio Canvas</h3>
            <p className="type-body" style={{ color: 'var(--color-text-muted)' }}>
              High-contrast alabaster typography on obsidian background with charcoal elevated
              surfaces.
            </p>
            <div className="surface-panel__card">
              <span className="type-label">Nested Surface (#181818)</span>
              <p className="type-body">Card container inheriting semantic border and text tokens.</p>
            </div>
            <div className="interactive-row">
              <button type="button" className="btn btn--primary">
                Primary CTA
              </button>
              <a
                href="#surfaces-heading"
                className="link-arrow"
                onClick={(e) => e.preventDefault()}
              >
                View Specimen
                <span className="link-arrow__glyph" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>

          <div className="surface-panel" data-surface="light">
            <span className="type-label">Contrasting Light Surface (#F5F3EE)</span>
            <h3 className="type-h3">Light Editorial Canvas</h3>
            <p className="type-body" style={{ color: 'var(--color-text-muted)' }}>
              Automatic semantic token inversion via <code>data-surface=&quot;light&quot;</code>{' '}
              for editorial pacing without theme-switching overhead.
            </p>
            <div className="surface-panel__card">
              <span className="type-label">Nested Surface (#E6E2D8)</span>
              <p className="type-body">
                Accessible obsidian and slate typography over warm alabaster and stone surfaces.
              </p>
            </div>
            <div className="interactive-row">
              <button type="button" className="btn btn--secondary">
                Secondary CTA
              </button>
              <a
                href="#surfaces-heading"
                className="link-arrow"
                onClick={(e) => e.preventDefault()}
              >
                View Specimen
                <span className="link-arrow__glyph" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="preview-band" aria-labelledby="layout-heading" style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className="preview-band__header">
            <span className="type-label">05 / Spacing &amp; Layout Grid</span>
            <h2 id="layout-heading" className="type-h2">
              Scale, Gutters &amp; Asymmetric Grid
            </h2>
          </div>

          <div className="spacing-list" style={{ marginBottom: 'var(--space-8)' }}>
            {SPACING_SCALE.map((item) => (
              <div key={item.token} className="spacing-row">
                <span className="swatch-card__token">{item.token}</span>
                <span className="type-label">{item.px}</span>
                <div className="spacing-bar" style={{ width: `var(${item.token})` }} />
              </div>
            ))}
          </div>

          <div className="editorial-grid">
            <div className="grid-demo-cell span-asymmetric-wide">
              <span className="type-label">Asymmetric Wide (7 / 12 cols)</span>
              <p className="type-body">Primary editorial column for visual focal points.</p>
            </div>
            <div className="grid-demo-cell span-asymmetric-narrow">
              <span className="type-label">Asymmetric Narrow (5 / 12 cols)</span>
              <p className="type-body">Supporting narrative or metadata column.</p>
            </div>
            <div className="grid-demo-cell span-half">
              <span className="type-label">Balanced Split (6 / 12 cols)</span>
              <p className="type-body">Left editorial module.</p>
            </div>
            <div className="grid-demo-cell span-half">
              <span className="type-label">Balanced Split (6 / 12 cols)</span>
              <p className="type-body">Right editorial module.</p>
            </div>
          </div>
        </div>

        <div className="full-bleed full-bleed-demo">
          <div className="container">
            <span className="type-label">Full-Bleed Container — .full-bleed</span>
            <p className="type-body" style={{ marginTop: 'var(--space-2)' }}>
              Edge-to-edge media band spanning 100% viewport width while inner content aligns to{' '}
              <code>--container-max</code> and <code>--gutter-x</code>.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
