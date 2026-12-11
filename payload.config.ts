import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { en } from '@payloadcms/translations/languages/en'
import { ar } from '@payloadcms/translations/languages/ar'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Hero } from './globals/Hero'
import { Navigation } from './globals/Navigation'
import { DEFAULT_HERO, DEFAULT_ICONS, DEFAULT_NAVIGATION } from './lib/hero-defaults'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { en, ar },
  },
  localization: {
    locales: [
      {
        label: 'English',
        code: 'en',
      },
      {
        label: 'العربية',
        code: 'ar',
        rtl: true,
      },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  collections: [Users, Media],
  globals: [Hero, Navigation],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
  onInit: async (payload) => {
    try {
      // Seed Hero global for both EN & AR if not yet populated
      const existingHeroEn = await payload.findGlobal({
        slug: 'hero',
        locale: 'en',
        fallbackLocale: false,
      })
      if (!existingHeroEn?.name) {
        await payload.updateGlobal({
          slug: 'hero',
          locale: 'en',
          data: {
            greetingPrefix: DEFAULT_HERO.en.greetingPrefix,
            name: DEFAULT_HERO.en.name,
            titleLine1: DEFAULT_HERO.en.titleLine1,
            titleLine2: DEFAULT_HERO.en.titleLine2,
            primaryCtaLabel: DEFAULT_HERO.en.primaryCtaLabel,
            primaryCtaHref: DEFAULT_HERO.en.primaryCtaHref,
            secondaryCtaLabel: DEFAULT_HERO.en.secondaryCtaLabel,
            secondaryCtaHref: DEFAULT_HERO.en.secondaryCtaHref,
            floatingIcons: DEFAULT_ICONS.en.map((ic) => ({
              label: ic.label,
              fallbackPath: ic.src,
            })),
          },
        })
      }

      const existingHeroAr = await payload.findGlobal({
        slug: 'hero',
        locale: 'ar',
        fallbackLocale: false,
      })
      if (!existingHeroAr?.name) {
        const currentHeroEn = await payload.findGlobal({
          slug: 'hero',
          locale: 'en',
        })
        const existingIconRows = Array.isArray(currentHeroEn?.floatingIcons)
          ? currentHeroEn.floatingIcons
          : []

        await payload.updateGlobal({
          slug: 'hero',
          locale: 'ar',
          data: {
            greetingPrefix: DEFAULT_HERO.ar.greetingPrefix,
            name: DEFAULT_HERO.ar.name,
            titleLine1: DEFAULT_HERO.ar.titleLine1,
            titleLine2: DEFAULT_HERO.ar.titleLine2,
            primaryCtaLabel: DEFAULT_HERO.ar.primaryCtaLabel,
            primaryCtaHref: DEFAULT_HERO.ar.primaryCtaHref,
            secondaryCtaLabel: DEFAULT_HERO.ar.secondaryCtaLabel,
            secondaryCtaHref: DEFAULT_HERO.ar.secondaryCtaHref,
            floatingIcons: DEFAULT_ICONS.ar.map((ic, idx) => ({
              id: existingIconRows[idx]?.id ?? undefined,
              label: ic.label,
              fallbackPath: ic.src,
            })),
          },
        })
      }

      // Seed Navigation global for both EN & AR if not yet populated
      const existingNavEn = await payload.findGlobal({
        slug: 'navigation',
        locale: 'en',
        fallbackLocale: false,
      })
      if (!existingNavEn?.brandName || !existingNavEn?.links?.length) {
        await payload.updateGlobal({
          slug: 'navigation',
          locale: 'en',
          data: {
            brandName: DEFAULT_NAVIGATION.en.brandName,
            brandTag: DEFAULT_NAVIGATION.en.brandTag,
            links: DEFAULT_NAVIGATION.en.links,
            ctaLabel: DEFAULT_NAVIGATION.en.ctaLabel,
            ctaHref: DEFAULT_NAVIGATION.en.ctaHref,
          },
        })
      }

      const existingNavAr = await payload.findGlobal({
        slug: 'navigation',
        locale: 'ar',
        fallbackLocale: false,
      })
      if (!existingNavAr?.brandName || !existingNavAr?.links?.[0]?.label) {
        const currentNavEn = await payload.findGlobal({
          slug: 'navigation',
          locale: 'en',
        })
        const existingLinks = Array.isArray(currentNavEn?.links) ? currentNavEn.links : []

        await payload.updateGlobal({
          slug: 'navigation',
          locale: 'ar',
          data: {
            brandName: DEFAULT_NAVIGATION.ar.brandName,
            brandTag: DEFAULT_NAVIGATION.ar.brandTag,
            links: DEFAULT_NAVIGATION.ar.links.map((lnk, idx) => ({
              id: existingLinks[idx]?.id ?? undefined,
              label: lnk.label,
              href: lnk.href,
            })),
            ctaLabel: DEFAULT_NAVIGATION.ar.ctaLabel,
            ctaHref: DEFAULT_NAVIGATION.ar.ctaHref,
          },
        })
      }
    } catch (err) {
      payload.logger.warn({ err }, 'Skipped initial Hero/Navigation localization seed')
    }
  },
})
