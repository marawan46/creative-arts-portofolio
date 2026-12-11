import { cacheLife, cacheTag } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'
import {
  DEFAULT_HERO,
  DEFAULT_ICONS,
  DEFAULT_NAVIGATION,
  type FloatingIconItem,
  type HeroContent,
  type Locale,
  type NavigationContent,
} from './hero-defaults'

function extractMediaUrl(media: unknown, fallback: string): string {
  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as Media).url
    if (typeof url === 'string' && url.length > 0) return url
  }
  return fallback
}

export async function getPortfolioHeroData(locale: Locale): Promise<{
  hero: HeroContent
  navigation: NavigationContent
}> {
  'use cache'
  cacheTag('hero', 'navigation')
  cacheLife('minutes')

  const fallbackHero = DEFAULT_HERO[locale]
  const fallbackNav = DEFAULT_NAVIGATION[locale]

  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    const [heroDoc, navDoc] = await Promise.all([
      payload.findGlobal({
        slug: 'hero',
        locale,
        depth: 1,
      }),
      payload.findGlobal({
        slug: 'navigation',
        locale,
        depth: 0,
      }),
    ])

    const rawIcons = Array.isArray(heroDoc?.floatingIcons) ? heroDoc.floatingIcons : []
    const defaultIcons = DEFAULT_ICONS[locale]

    const icons: FloatingIconItem[] =
      rawIcons.length > 0
        ? rawIcons.slice(0, 7).map((item, idx) => {
            const def = defaultIcons[idx] ?? defaultIcons[0]
            const fallbackPath =
              typeof item.fallbackPath === 'string' && item.fallbackPath.trim().length > 0
                ? item.fallbackPath.trim()
                : def.src
            return {
              src: extractMediaUrl(item.icon, fallbackPath),
              alt: item.label || def.alt,
              label: item.label || def.label,
            }
          })
        : defaultIcons

    const hero: HeroContent = {
      greetingPrefix: heroDoc?.greetingPrefix || fallbackHero.greetingPrefix,
      name: heroDoc?.name || fallbackHero.name,
      titleLine1: heroDoc?.titleLine1 || fallbackHero.titleLine1,
      titleLine2: heroDoc?.titleLine2 || fallbackHero.titleLine2,
      primaryCtaLabel: heroDoc?.primaryCtaLabel || fallbackHero.primaryCtaLabel,
      primaryCtaHref: heroDoc?.primaryCtaHref || fallbackHero.primaryCtaHref,
      secondaryCtaLabel: heroDoc?.secondaryCtaLabel || fallbackHero.secondaryCtaLabel,
      secondaryCtaHref: heroDoc?.secondaryCtaHref || fallbackHero.secondaryCtaHref,
      baseImageUrl: extractMediaUrl(heroDoc?.baseImage, fallbackHero.baseImageUrl),
      revealImageUrl: extractMediaUrl(heroDoc?.revealImage, fallbackHero.revealImageUrl),
      icons,
    }

    const rawLinks = Array.isArray(navDoc?.links) ? navDoc.links : []
    const navigation: NavigationContent = {
      brandName: navDoc?.brandName || fallbackNav.brandName,
      brandTag: navDoc?.brandTag ?? fallbackNav.brandTag,
      links:
        rawLinks.length > 0
          ? rawLinks.map((lnk) => ({
              label: lnk.label || '',
              href: lnk.href || '#',
            }))
          : fallbackNav.links,
      ctaLabel: navDoc?.ctaLabel || fallbackNav.ctaLabel,
      ctaHref: navDoc?.ctaHref || fallbackNav.ctaHref,
    }

    return { hero, navigation }
  } catch (err) {
    console.warn('Payload Hero/Navigation fetch failed, using defaults:', err)
    return { hero: fallbackHero, navigation: fallbackNav }
  }
}
