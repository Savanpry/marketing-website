import { BUSINESS_CONFIG } from '@/data/business'

export interface NavItem {
  id: 'home' | 'about' | 'services' | 'work' | 'contact'
  number: string
  label: string
  href: string
  showInDesktop: boolean
  implemented: boolean
}

export const SITE_BRAND = {
  name: BUSINESS_CONFIG.brand.name,
  accentMark: BUSINESS_CONFIG.brand.accentMark,
} as const

export const NAV_ITEMS: readonly NavItem[] = [
  {
    id: 'home',
    number: '01',
    label: 'Home',
    href: '#home',
    showInDesktop: true,
    implemented: true,
  },
  {
    id: 'about',
    number: '02',
    label: 'About',
    href: '#about',
    showInDesktop: true,
    implemented: true,
  },
  {
    id: 'services',
    number: '03',
    label: 'Services',
    href: '#services',
    showInDesktop: true,
    implemented: true,
  },
  {
    id: 'work',
    number: '04',
    label: 'Work',
    href: '#work',
    showInDesktop: true,
    implemented: true,
  },
  {
    id: 'contact',
    number: '05',
    label: 'Contact',
    href: '#contact',
    showInDesktop: false,
    implemented: true,
  },
]

export const HEADER_CTA = {
  id: 'contact' as const,
  label: "Let's Talk",
  href: '#contact',
  implemented: true,
}
