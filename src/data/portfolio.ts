export type PortfolioLayoutVariant =
  | 'featured'
  | 'asymmetric-narrow'
  | 'asymmetric-wide'
  | 'closing-wide'

export interface PortfolioProject {
  id: string
  number: string
  title: string
  discipline: string
  statusLabel: string
  layout: PortfolioLayoutVariant
  aspectRatio: string
  media: {
    src: string
    srcSet: string
    webpSrcSet: string
    sizes: string
    width: number
    height: number
    alt: string
    isTemporary: boolean
  }
}

export const PORTFOLIO_CONTENT = {
  eyebrow: '03 / SELECTED WORK',
  secondaryLabel: 'THE PORTFOLIO',
  headlineLines: [
    { text: 'Work that speaks.', muted: false },
    { text: 'Stories that stay.', muted: true },
  ],
  intro:
    'A selection of creative explorations across filmmaking, brand storytelling, and digital content — shaped by ideas, crafted with intention.',
  metadata: 'CREATIVE DIRECTION / VISUAL STORYTELLING',
  projects: [
    {
      id: 'motion-in-focus',
      number: '01',
      title: 'Motion in Focus',
      discipline: 'Video Production',
      statusLabel: 'CONCEPT PROJECT',
      layout: 'featured',
      aspectRatio: '16 / 9',
      media: {
        src: '/media/work-motion-focus.jpg',
        srcSet: '/media/work-motion-focus-768.jpg 768w, /media/work-motion-focus.jpg 1344w',
        webpSrcSet:
          '/media/work-motion-focus-768.webp 768w, /media/work-motion-focus.webp 1344w',
        sizes: '(min-width: 1024px) 92vw, 100vw',
        width: 1344,
        height: 756,
        alt: 'Matte-charcoal sports coupe in motion on wet asphalt at dusk with architectural reflections',
        isTemporary: true,
      },
    },
    {
      id: 'beyond-the-product',
      number: '02',
      title: 'Beyond the Product',
      discipline: 'Brand Marketing',
      statusLabel: 'CONCEPT PROJECT',
      layout: 'asymmetric-narrow',
      aspectRatio: '3 / 4',
      media: {
        src: '/media/work-beyond-product.jpg',
        srcSet: '/media/work-beyond-product-640.jpg 640w, /media/work-beyond-product.jpg 864w',
        webpSrcSet:
          '/media/work-beyond-product-640.webp 640w, /media/work-beyond-product.webp 864w',
        sizes: '(min-width: 1024px) 38vw, (min-width: 768px) 46vw, 100vw',
        width: 864,
        height: 1152,
        alt: 'Sculpted brushed-aluminum and frosted-amber vessel on travertine stone under directional sunlight',
        isTemporary: true,
      },
    },
    {
      id: 'frames-in-motion',
      number: '03',
      title: 'Frames in Motion',
      discipline: 'Video Editing',
      statusLabel: 'CONCEPT PROJECT',
      layout: 'asymmetric-wide',
      aspectRatio: '4 / 3',
      media: {
        src: '/media/work-frames-motion.jpg',
        srcSet: '/media/work-frames-motion-720.jpg 720w, /media/work-frames-motion.jpg 1152w',
        webpSrcSet:
          '/media/work-frames-motion-720.webp 720w, /media/work-frames-motion.webp 1152w',
        sizes: '(min-width: 1024px) 54vw, (min-width: 768px) 46vw, 100vw',
        width: 1152,
        height: 864,
        alt: 'Contemporary dancer in motion inside a brutalist concrete gallery under skylight beams',
        isTemporary: true,
      },
    },
    {
      id: 'made-for-the-feed',
      number: '04',
      title: 'Made for the Feed',
      discipline: 'Social Media Content',
      statusLabel: 'CONCEPT PROJECT',
      layout: 'closing-wide',
      aspectRatio: '16 / 9',
      media: {
        src: '/media/work-made-feed.jpg',
        srcSet: '/media/work-made-feed-768.jpg 768w, /media/work-made-feed.jpg 1344w',
        webpSrcSet: '/media/work-made-feed-768.webp 768w, /media/work-made-feed.webp 1344w',
        sizes: '(min-width: 1024px) 78vw, 100vw',
        width: 1344,
        height: 756,
        alt: 'Minimalist matte-black ceramic carafe and amber glassware on dark linen in afternoon window light',
        isTemporary: true,
      },
    },
  ] satisfies readonly PortfolioProject[],
} as const
