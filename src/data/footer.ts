import { HEADER_CTA, NAV_ITEMS, SITE_BRAND } from '@/data/navigation'

export interface FooterLink {
  id: string
  label: string
  href: string
}

export const FOOTER_CONTENT = {
  eyebrow: '06 / THE STUDIO',
  secondaryLabel: 'END OF PAGE',
  statementLines: [
    { text: 'Independent by nature.', muted: false },
    { text: 'Creative by choice.', muted: true },
  ],
  metadata: 'PRODUCTION / STRATEGY / CONTENT',
  exploreHeading: 'EXPLORE',
  exploreLinks: NAV_ITEMS.filter((item) => item.showInDesktop).map((item) => ({
    id: item.id,
    label: item.label,
    href: item.href,
  })) satisfies readonly FooterLink[],
  connectHeading: 'CONNECT',
  connectLinks: [
    {
      id: HEADER_CTA.id,
      label: HEADER_CTA.label,
      href: HEADER_CTA.href,
    },
    {
      id: 'process',
      label: 'Our Process',
      href: '#process',
    },
  ] satisfies readonly FooterLink[],
  brand: SITE_BRAND,
  backToTop: {
    label: 'BACK TO TOP',
    href: '#home',
    ariaLabel: 'Back to top of page',
  },
} as const
