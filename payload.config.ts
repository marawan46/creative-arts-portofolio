import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { en } from '@payloadcms/translations/languages/en'
import { ar } from '@payloadcms/translations/languages/ar'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Projects } from './collections/Projects'
import { Hero } from './globals/Hero'
import { Navigation } from './globals/Navigation'
import { About } from './globals/About'
import { Contact } from './globals/Contact'
import {
  DEFAULT_ABOUT,
  DEFAULT_CONTACT,
  DEFAULT_HERO,
  DEFAULT_ICONS,
  DEFAULT_NAVIGATION,
  DEFAULT_PROJECTS,
} from './lib/hero-defaults'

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
  collections: [Users, Media, Projects],
  globals: [Hero, Navigation, About, Contact],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || '',
      authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
    },
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      alwaysInsertFields: true,
      collections: {
        media: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: false,
      addRandomSuffix: true,
    }),
  ],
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

      // Seed About global for both EN & AR if not yet populated
      const existingAboutEn = await payload.findGlobal({
        slug: 'about',
        locale: 'en',
        fallbackLocale: false,
      })
      if (!existingAboutEn?.manifesto) {
        await payload.updateGlobal({
          slug: 'about',
          locale: 'en',
          data: {
            eyebrow: DEFAULT_ABOUT.en.eyebrow,
            headingAccent: DEFAULT_ABOUT.en.headingAccent,
            manifesto: DEFAULT_ABOUT.en.manifesto,
            bio: DEFAULT_ABOUT.en.bio,
            locationLabel: DEFAULT_ABOUT.en.locationLabel,
            availabilityLabel: DEFAULT_ABOUT.en.availabilityLabel,
            studioCards: DEFAULT_ABOUT.en.studioCards.map((c) => ({
              tag: c.tag,
              title: c.title,
              caption: c.caption,
              fallbackImage: c.imageUrl,
              tone: c.tone,
            })),
          },
        })
      }

      const existingAboutAr = await payload.findGlobal({
        slug: 'about',
        locale: 'ar',
        fallbackLocale: false,
      })
      if (!existingAboutAr?.manifesto) {
        const currentAboutEn = await payload.findGlobal({
          slug: 'about',
          locale: 'en',
        })
        const existingCards = Array.isArray(currentAboutEn?.studioCards)
          ? currentAboutEn.studioCards
          : []

        await payload.updateGlobal({
          slug: 'about',
          locale: 'ar',
          data: {
            eyebrow: DEFAULT_ABOUT.ar.eyebrow,
            headingAccent: DEFAULT_ABOUT.ar.headingAccent,
            manifesto: DEFAULT_ABOUT.ar.manifesto,
            bio: DEFAULT_ABOUT.ar.bio,
            locationLabel: DEFAULT_ABOUT.ar.locationLabel,
            availabilityLabel: DEFAULT_ABOUT.ar.availabilityLabel,
            studioCards: DEFAULT_ABOUT.ar.studioCards.map((c, idx) => ({
              id: existingCards[idx]?.id ?? undefined,
              tag: c.tag,
              title: c.title,
              caption: c.caption,
              fallbackImage: c.imageUrl,
              tone: c.tone,
            })),
          },
        })
      }

      // Seed Contact global for both EN & AR if not yet populated
      const existingContactEn = await payload.findGlobal({
        slug: 'contact',
        locale: 'en',
        fallbackLocale: false,
      })
      if (!existingContactEn?.email) {
        await payload.updateGlobal({
          slug: 'contact',
          locale: 'en',
          data: {
            headingLine1: DEFAULT_CONTACT.en.headingLine1,
            headingAccent: DEFAULT_CONTACT.en.headingAccent,
            intro: DEFAULT_CONTACT.en.intro,
            email: DEFAULT_CONTACT.en.email,
            socials: DEFAULT_CONTACT.en.socials.map((s) => ({
              platformId: s.id,
              platform: s.platform,
              handle: s.handle,
              href: s.href,
            })),
          },
        })
      }

      const existingContactAr = await payload.findGlobal({
        slug: 'contact',
        locale: 'ar',
        fallbackLocale: false,
      })
      if (!existingContactAr?.intro) {
        const currentContactEn = await payload.findGlobal({
          slug: 'contact',
          locale: 'en',
        })
        const existingSocials = Array.isArray(currentContactEn?.socials)
          ? currentContactEn.socials
          : []

        await payload.updateGlobal({
          slug: 'contact',
          locale: 'ar',
          data: {
            headingLine1: DEFAULT_CONTACT.ar.headingLine1,
            headingAccent: DEFAULT_CONTACT.ar.headingAccent,
            intro: DEFAULT_CONTACT.ar.intro,
            email: DEFAULT_CONTACT.ar.email,
            socials: DEFAULT_CONTACT.ar.socials.map((s, idx) => ({
              id: existingSocials[idx]?.id ?? undefined,
              platformId: s.id,
              platform: s.platform,
              handle: s.handle,
              href: s.href,
            })),
          },
        })
      }

      // Seed default EN & AR Projects if collection is empty
      const existingProjects = await payload.find({
        collection: 'projects',
        limit: 24,
      })
      if (existingProjects.totalDocs === 0) {
        for (let i = 0; i < DEFAULT_PROJECTS.en.length; i++) {
          const enProj = DEFAULT_PROJECTS.en[i]
          const arProj = DEFAULT_PROJECTS.ar[i]

          const created = await payload.create({
            collection: 'projects',
            locale: 'en',
            data: {
              title: enProj.title,
              slug: enProj.slug,
              category: enProj.category,
              year: enProj.year,
              order: i + 1,
              featured: enProj.featured,
              summary: enProj.summary,
              role: enProj.role,
              client: enProj.client,
              fallbackCover: enProj.coverUrl,
              tags: enProj.tags.map((t) => ({ label: t })),
              tools: enProj.tools.map((name) => ({ name })),
              processSteps: enProj.processSteps.map((step) => ({
                title: step.title,
                description: step.description,
                mediaUrl: step.mediaUrl,
                mediaType: step.mediaKind,
              })),
              gallery: enProj.gallery.map((g) => ({
                title: g.title,
                caption: g.caption,
                mediaUrl: g.mediaUrl,
                mediaType: g.mediaKind,
              })),
            },
          })

          if (arProj) {
            const existingTags = Array.isArray(created.tags) ? created.tags : []
            const existingSteps = Array.isArray(created.processSteps) ? created.processSteps : []
            const existingGallery = Array.isArray(created.gallery) ? created.gallery : []

            await payload.update({
              collection: 'projects',
              id: created.id,
              locale: 'ar',
              data: {
                title: arProj.title,
                summary: arProj.summary,
                role: arProj.role,
                client: arProj.client,
                tags: arProj.tags.map((t, tIdx) => ({
                  id: existingTags[tIdx]?.id ?? undefined,
                  label: t,
                })),
                processSteps: arProj.processSteps.map((step, sIdx) => ({
                  id: existingSteps[sIdx]?.id ?? undefined,
                  title: step.title,
                  description: step.description,
                  mediaUrl: step.mediaUrl,
                  mediaType: step.mediaKind,
                })),
                gallery: arProj.gallery.map((g, gIdx) => ({
                  id: existingGallery[gIdx]?.id ?? undefined,
                  title: g.title,
                  caption: g.caption,
                  mediaUrl: g.mediaUrl,
                  mediaType: g.mediaKind,
                })),
              },
            })
          }
        }
      } else {
        // Backfill tools & processSteps on existing default projects if not yet populated
        for (const doc of existingProjects.docs) {
          const hasSteps = Array.isArray(doc.processSteps) && doc.processSteps.length > 0
          const hasTools = Array.isArray(doc.tools) && doc.tools.length > 0
          if (hasSteps && hasTools) continue

          const enDef = DEFAULT_PROJECTS.en.find((p) => p.slug === doc.slug)
          const arDef = DEFAULT_PROJECTS.ar.find((p) => p.slug === doc.slug)
          if (!enDef) continue

          const updated = await payload.update({
            collection: 'projects',
            id: doc.id,
            locale: 'en',
            data: {
              ...(hasTools ? {} : { tools: enDef.tools.map((name) => ({ name })) }),
              ...(hasSteps
                ? {}
                : {
                    processSteps: enDef.processSteps.map((step) => ({
                      title: step.title,
                      description: step.description,
                      mediaUrl: step.mediaUrl,
                      mediaType: step.mediaKind,
                    })),
                  }),
            },
          })

          if (!hasSteps && arDef) {
            const stepRows = Array.isArray(updated.processSteps) ? updated.processSteps : []
            await payload.update({
              collection: 'projects',
              id: doc.id,
              locale: 'ar',
              data: {
                processSteps: arDef.processSteps.map((step, sIdx) => ({
                  id: stepRows[sIdx]?.id ?? undefined,
                  title: step.title,
                  description: step.description,
                  mediaUrl: step.mediaUrl,
                  mediaType: step.mediaKind,
                })),
              },
            })
          }
        }
      }
    } catch (err) {
      payload.logger.warn({ err }, 'Skipped initial Hero/Navigation localization seed')
    }
  },
})
