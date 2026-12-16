import { BUSINESS_CONFIG } from '@/data/business'

export interface SeoConfig {
  siteName: string
  businessName: string
  isProvisionalBrand: boolean
  title: string
  description: string
  productionUrl: string | null
  indexingEnabled: boolean
  robotsDirective: 'noindex, nofollow' | 'index, follow'
  socialImage: {
    path: string
    width: number
    height: number
    alt: string
    isProvisional: boolean
  }
  contact: {
    email: string | null
    telephone: string | null
    address: string | null
    location: string | null
  }
  socialProfiles: readonly string[]
}

export const SEO_CONFIG: SeoConfig = {
  siteName: BUSINESS_CONFIG.brand.fullName,
  businessName: BUSINESS_CONFIG.brand.fullName,
  isProvisionalBrand: BUSINESS_CONFIG.brand.isProvisional,
  title: `${BUSINESS_CONFIG.brand.fullName} — Creative Production & Brand Marketing`,
  description: BUSINESS_CONFIG.description,
  productionUrl: BUSINESS_CONFIG.domain.productionUrl,
  indexingEnabled: BUSINESS_CONFIG.domain.indexingEnabled,
  robotsDirective: BUSINESS_CONFIG.domain.indexingEnabled ? 'index, follow' : 'noindex, nofollow',
  socialImage: {
    path: '/og-image.jpg',
    width: 1200,
    height: 630,
    alt: `${BUSINESS_CONFIG.brand.fullName} — We Create. You Make An Impact.`,
    isProvisional: BUSINESS_CONFIG.brand.isProvisional,
  },
  contact: {
    email: BUSINESS_CONFIG.contact.email,
    telephone: BUSINESS_CONFIG.contact.telephone,
    address: BUSINESS_CONFIG.contact.address,
    location: BUSINESS_CONFIG.contact.location,
  },
  socialProfiles: [
    BUSINESS_CONFIG.social.instagram,
    BUSINESS_CONFIG.social.linkedin,
    BUSINESS_CONFIG.social.youtube,
  ].filter((url): url is string => Boolean(url)),
}

/**
 * Structured data is deferred until productionUrl, indexingEnabled,
 * and confirmed business identity/contact details are supplied.
 */
export function buildStructuredData(config: SeoConfig): Record<string, unknown> | null {
  if (!config.productionUrl || !config.indexingEnabled || config.isProvisionalBrand) {
    return null
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: config.siteName,
        url: config.productionUrl,
      },
      {
        '@type': 'ProfessionalService',
        name: config.businessName,
        description: config.description,
        url: config.productionUrl,
        ...(config.contact.email ? { email: config.contact.email } : {}),
        ...(config.contact.telephone ? { telephone: config.contact.telephone } : {}),
        ...(config.socialProfiles.length > 0 ? { sameAs: config.socialProfiles } : {}),
      },
    ],
  }
}
