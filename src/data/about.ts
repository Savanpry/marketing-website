export const ABOUT_CONTENT = {
  eyebrow: '01 / WHO WE ARE',
  secondaryLabel: 'THE STUDIO',
  headlineLines: [
    { text: 'More than content.', muted: false },
    { text: 'We create culture.', muted: true },
  ],
  supportingHeading: 'Built on creativity. Driven by purpose.',
  paragraphs: [
    "We're an independent creative studio bringing filmmaking, brand strategy, and digital storytelling together under one roof.",
    'From the first frame to the final campaign, we combine creative thinking with purposeful execution to create content that connects with people.',
  ],
  cta: {
    label: 'Discover Our Services',
    href: '#services',
    implemented: true,
  },
  image: {
    src: '/media/about-process.jpg',
    srcSet: '/media/about-process-720.jpg 720w, /media/about-process.jpg 1152w',
    webpSrcSet: '/media/about-process-720.webp 720w, /media/about-process.webp 1152w',
    sizes: '(min-width: 1024px) 54vw, (min-width: 768px) 46vw, 100vw',
    width: 1152,
    height: 864,
    alt: 'Creative studio desk with storyboards, color reference cards, and editing monitor under warm tungsten light',
    caption: '01 — BEHIND THE CREATIVE PROCESS',
    isTemporary: true,
  },
  metadata: 'CREATIVE THINKING / PURPOSEFUL EXECUTION',
} as const
