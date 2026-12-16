export interface BusinessConfig {
  brand: {
    name: string
    accentMark: string
    fullName: string
    isProvisional: boolean
  }
  description: string
  contact: {
    email: string | null
    telephone: string | null
    whatsapp: string | null
    address: string | null
    location: string | null
    serviceAreas: readonly string[]
  }
  social: {
    instagram: string | null
    linkedin: string | null
    youtube: string | null
  }
  domain: {
    productionUrl: string | null
    indexingEnabled: boolean
  }
  showreel: {
    videoSrc: string | null
    posterSrc: string
  }
  legal: {
    privacyUrl: string | null
    termsUrl: string | null
  }
  inquiry: {
    endpoint: string | null
  }
  readiness: {
    brandConfirmed: boolean
    mediaConfirmed: boolean
    portfolioConfirmed: boolean
    showreelConfirmed: boolean
    backendConfigured: boolean
    legalConfirmed: boolean
  }
}

const configuredEndpoint = import.meta.env.VITE_INQUIRY_ENDPOINT?.trim() || null

export const BUSINESS_CONFIG: BusinessConfig = {
  brand: {
    name: 'STUDIO',
    accentMark: '.',
    fullName: 'STUDIO.',
    isProvisional: true,
  },
  description:
    'Independent creative studio bringing video production, cinematic editing, brand marketing, and social media management together through purposeful visual storytelling.',
  contact: {
    email: null,
    telephone: null,
    whatsapp: null,
    address: null,
    location: null,
    serviceAreas: [],
  },
  social: {
    instagram: null,
    linkedin: null,
    youtube: null,
  },
  domain: {
    productionUrl: null,
    indexingEnabled: false,
  },
  showreel: {
    videoSrc: null,
    posterSrc: '/media/hero-studio.jpg',
  },
  legal: {
    privacyUrl: null,
    termsUrl: null,
  },
  inquiry: {
    endpoint: configuredEndpoint,
  },
  readiness: {
    brandConfirmed: false,
    mediaConfirmed: false,
    portfolioConfirmed: false,
    showreelConfirmed: false,
    backendConfigured: Boolean(configuredEndpoint),
    legalConfirmed: false,
  },
}
