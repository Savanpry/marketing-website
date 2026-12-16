export interface ServiceMedia {
  src: string
  srcSet: string
  webpSrcSet: string
  sizes: string
  width: number
  height: number
  alt: string
  isTemporary: boolean
}

export interface ServiceItem {
  id: string
  number: string
  title: string
  description: string
  capabilities: readonly string[]
  media: ServiceMedia
}

export const SERVICES_CONTENT = {
  eyebrow: '02 / WHAT WE DO',
  secondaryLabel: 'OUR EXPERTISE',
  headlineLines: [
    { text: 'Made to create.', muted: false },
    { text: 'Built to connect.', muted: true },
  ],
  intro:
    'From the first idea to the final impression, we bring creativity, strategy, and execution together to help brands tell better stories.',
  services: [
    {
      id: 'video-production',
      number: '01',
      title: 'Video Production',
      description:
        'From concept to camera, we create cinematic visuals that capture attention and tell stories with purpose.',
      capabilities: [
        'Commercial shoots',
        'Brand films',
        'Product videos',
        'Creative direction',
      ],
      media: {
        src: '/media/service-production.jpg',
        srcSet: '/media/service-production-720.jpg 720w, /media/service-production.jpg 1152w',
        webpSrcSet:
          '/media/service-production-720.webp 720w, /media/service-production.webp 1152w',
        sizes: '(min-width: 1024px) 38vw, 100vw',
        width: 1152,
        height: 864,
        alt: 'Behind-the-scenes commercial film production set with overhead studio lighting rig',
        isTemporary: true,
      },
    },
    {
      id: 'video-editing',
      number: '02',
      title: 'Video Editing',
      description:
        'We turn raw footage into compelling visual stories through thoughtful pacing, precise editing, and cinematic finishing.',
      capabilities: [
        'Cinematic editing',
        'Short-form content',
        'Color grading',
        'Motion graphics',
      ],
      media: {
        src: '/media/service-editing.jpg',
        srcSet: '/media/service-editing-720.jpg 720w, /media/service-editing.jpg 1152w',
        webpSrcSet: '/media/service-editing-720.webp 720w, /media/service-editing.webp 1152w',
        sizes: '(min-width: 1024px) 38vw, 100vw',
        width: 1152,
        height: 864,
        alt: 'Dark post-production color-grading and editing suite with calibrated reference monitor',
        isTemporary: true,
      },
    },
    {
      id: 'brand-marketing',
      number: '03',
      title: 'Brand Marketing',
      description:
        'We connect creative ideas with strategic thinking to help brands communicate clearly, stand out, and build meaningful connections.',
      capabilities: [
        'Brand strategy',
        'Campaign concepts',
        'Creative marketing',
        'Content direction',
      ],
      media: {
        src: '/media/service-marketing.jpg',
        srcSet: '/media/service-marketing-720.jpg 720w, /media/service-marketing.jpg 1152w',
        webpSrcSet: '/media/service-marketing-720.webp 720w, /media/service-marketing.webp 1152w',
        sizes: '(min-width: 1024px) 38vw, 100vw',
        width: 1152,
        height: 864,
        alt: 'Minimalist studio strategy table with editorial layout grids and tactile swatches',
        isTemporary: true,
      },
    },
    {
      id: 'social-media-management',
      number: '04',
      title: 'Social Media Management',
      description:
        'We create and manage purposeful social content that keeps brands consistent, relevant, and connected with their audience.',
      capabilities: [
        'Content planning',
        'Social media creatives',
        'Reels and short-form videos',
        'Account management',
      ],
      media: {
        src: '/media/service-social.jpg',
        srcSet: '/media/service-social-720.jpg 720w, /media/service-social.jpg 1152w',
        webpSrcSet: '/media/service-social-720.webp 720w, /media/service-social.webp 1152w',
        sizes: '(min-width: 1024px) 38vw, 100vw',
        width: 1152,
        height: 864,
        alt: 'Vertical mobile cinema rig filming a studio product setup under key lighting',
        isTemporary: true,
      },
    },
  ] satisfies readonly ServiceItem[],
  closing: {
    prompt: 'Have something in mind?',
    ctaLabel: "Let's Talk",
    href: '#contact',
    implemented: true,
    metadata: 'STRATEGY / CREATIVITY / EXECUTION',
  },
} as const
