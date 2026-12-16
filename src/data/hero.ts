import { BUSINESS_CONFIG } from '@/data/business'

export interface HeroMediaConfig {
  src: string
  srcSet: string
  webpSrcSet: string
  sizes: string
  width: number
  height: number
  alt: string
  isTemporary: boolean
}

export const HERO_CONTENT = {
  eyebrow: 'INDEPENDENT CREATIVE STUDIO',
  headlineLines: [
    { text: 'We Create.', accentPunctuation: false },
    { text: 'You Make', accentPunctuation: false },
    { text: 'An Impact', punctuation: '.', accentPunctuation: true },
  ],
  description:
    'We transform ideas into powerful visuals, meaningful brands, and digital experiences that move people.',
  primaryCta: {
    id: 'work' as const,
    label: 'Explore Our Work',
    href: '#work',
    implemented: true,
    pendingMessage: '',
  },
  showreel: {
    label: 'Play Showreel',
    videoSrc: BUSINESS_CONFIG.showreel.videoSrc,
    pendingMessage: 'Showreel playback is pending final studio reel footage.',
  },
  metadata: 'PRODUCTION / STRATEGY / CONTENT',
  scrollLabel: 'SCROLL TO EXPLORE',
  scrollTarget: {
    href: '#about',
    implemented: true,
    pendingMessage: '',
  },
  media: {
    src: '/media/hero-studio.jpg',
    srcSet: '/media/hero-studio-800.jpg 800w, /media/hero-studio.jpg 1344w',
    webpSrcSet: '/media/hero-studio-800.webp 800w, /media/hero-studio.webp 1344w',
    sizes: '100vw',
    width: 1344,
    height: 756,
    alt: 'Cinema camera rig inside a dimly lit commercial film soundstage',
    isTemporary: true,
  } satisfies HeroMediaConfig,
} as const
