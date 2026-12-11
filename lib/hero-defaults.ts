export type Locale = 'en' | 'ar'

export const LOCALES: readonly Locale[] = ['en', 'ar'] as const

export function isLocale(value: string): value is Locale {
  return value === 'en' || value === 'ar'
}

export interface NavLinkItem {
  label: string
  href: string
}

export interface NavigationContent {
  brandName: string
  brandTag: string
  links: NavLinkItem[]
  ctaLabel: string
  ctaHref: string
}

export interface FloatingIconItem {
  src: string
  alt: string
  label: string
}

export interface HeroContent {
  greetingPrefix: string
  name: string
  titleLine1: string
  titleLine2: string
  primaryCtaLabel: string
  primaryCtaHref: string
  secondaryCtaLabel: string
  secondaryCtaHref: string
  baseImageUrl: string
  revealImageUrl: string
  icons: FloatingIconItem[]
}

export const DEFAULT_NAVIGATION: Record<Locale, NavigationContent> = {
  en: {
    brandName: 'MARAWAN',
    brandTag: '/ STUDIO',
    links: [
      { label: 'Work', href: '#work' },
      { label: 'Playground', href: '#playground' },
      { label: 'About', href: '#about' },
    ],
    ctaLabel: 'Say hi',
    ctaHref: '#contact',
  },
  ar: {
    brandName: 'مروان',
    brandTag: '/ ستوديو',
    links: [
      { label: 'أعمالي', href: '#work' },
      { label: 'التجارب', href: '#playground' },
      { label: 'عني', href: '#about' },
    ],
    ctaLabel: 'تواصل معي',
    ctaHref: '#contact',
  },
}

export const DEFAULT_ICONS: Record<Locale, FloatingIconItem[]> = {
  en: [
    { src: '/images/icons/Target_perspective_matte.svg', alt: 'Target', label: 'Direction' },
    { src: '/images/icons/Text_perspective_matte.svg', alt: 'Typography', label: 'Typography' },
    { src: '/images/icons/Brush_perspective_matte.svg', alt: 'Paintbrush', label: 'Illustration' },
    { src: '/images/icons/Rocket_perspective_matte.svg', alt: 'Rocket', label: 'Concepts' },
    { src: '/images/icons/Paints_perspective_matte.svg', alt: 'Paint palette', label: 'Color & Art' },
    { src: '/images/icons/Camera_perspective_matte.svg', alt: 'Camera', label: 'Visuals' },
    { src: '/images/icons/Video_camera_perspective_matte.svg', alt: 'Motion & Video', label: 'Motion' },
  ],
  ar: [
    { src: '/images/icons/Target_perspective_matte.svg', alt: 'هدف', label: 'التوجيه الفني' },
    { src: '/images/icons/Text_perspective_matte.svg', alt: 'تايبوغرافي', label: 'الخط والتصميم' },
    { src: '/images/icons/Brush_perspective_matte.svg', alt: 'فرشاة رسم', label: 'الرسم والتوضيح' },
    { src: '/images/icons/Rocket_perspective_matte.svg', alt: 'صاروخ', label: 'الأفكار الإبداعية' },
    { src: '/images/icons/Paints_perspective_matte.svg', alt: 'باليت ألوان', label: 'الألوان والفن' },
    { src: '/images/icons/Camera_perspective_matte.svg', alt: 'كاميرا', label: 'التصوير البصري' },
    { src: '/images/icons/Video_camera_perspective_matte.svg', alt: 'كاميرا فيديو', label: 'الموشن والفيديو' },
  ],
}

export const DEFAULT_HERO: Record<Locale, HeroContent> = {
  en: {
    greetingPrefix: "Hey, I'm",
    name: 'Marawan Elbehery',
    titleLine1: 'graphic',
    titleLine2: 'designer & artist',
    primaryCtaLabel: 'Explore my work',
    primaryCtaHref: '#work',
    secondaryCtaLabel: "Let's collaborate",
    secondaryCtaHref: '#contact',
    baseImageUrl: '/images/hero-layer-1.png',
    revealImageUrl: '/images/hero-layer-2.png',
    icons: DEFAULT_ICONS.en,
  },
  ar: {
    greetingPrefix: 'أهلاً، أنا',
    name: 'مروان البحيري',
    titleLine1: 'مصمم جرافيك',
    titleLine2: 'وفنان بصري',
    primaryCtaLabel: 'استكشف أعمالي',
    primaryCtaHref: '#work',
    secondaryCtaLabel: 'لنعمل معاً',
    secondaryCtaHref: '#contact',
    baseImageUrl: '/images/hero-layer-1.png',
    revealImageUrl: '/images/hero-layer-2.png',
    icons: DEFAULT_ICONS.ar,
  },
}
