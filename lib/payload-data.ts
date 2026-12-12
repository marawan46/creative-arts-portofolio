import { cacheLife, cacheTag } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media, Project } from '@/payload-types'
import {
  DEFAULT_ABOUT,
  DEFAULT_CONTACT,
  DEFAULT_HERO,
  DEFAULT_ICONS,
  DEFAULT_NAVIGATION,
  DEFAULT_PROJECTS,
  type AboutContent,
  type AboutSoftwareIcon,
  type AboutStudioCard,
  type ContactContent,
  type FloatingIconItem,
  type HeroContent,
  type Locale,
  type NavigationContent,
  type ProjectGalleryItem,
  type ProjectItem,
  type ProjectMediaKind,
  type ProjectProcessStep,
} from './hero-defaults'

const VIDEO_URL_PATTERN = /\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i

function extractMediaUrl(media: unknown, fallback: string): string {
  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as Media).url
    if (typeof url === 'string' && url.length > 0) return url
  }
  return fallback
}

function detectMediaKind(
  media: unknown,
  resolvedUrl: string,
  explicitType?: 'auto' | 'image' | 'video' | null,
): ProjectMediaKind {
  if (explicitType === 'video') return 'video'
  if (explicitType === 'image') return 'image'

  if (media && typeof media === 'object' && 'mimeType' in media) {
    const mime = (media as Media).mimeType
    if (typeof mime === 'string' && mime.toLowerCase().startsWith('video/')) {
      return 'video'
    }
  }

  if (VIDEO_URL_PATTERN.test(resolvedUrl)) {
    return 'video'
  }

  return 'image'
}

function mapPayloadProject(doc: Project, fallbackList: ProjectItem[], idx: number): ProjectItem {
  const def =
    fallbackList.find((item) => item.slug === doc.slug) ??
    fallbackList[idx] ??
    fallbackList[0]

  const fallbackCover =
    typeof doc.fallbackCover === 'string' && doc.fallbackCover.trim().length > 0
      ? doc.fallbackCover.trim()
      : def.coverUrl

  const rawTags = Array.isArray(doc.tags) ? doc.tags : []
  const rawTools = Array.isArray(doc.tools) ? doc.tools : []
  const rawSteps = Array.isArray(doc.processSteps) ? doc.processSteps : []
  const rawGallery = Array.isArray(doc.gallery) ? doc.gallery : []

  const processSteps: ProjectProcessStep[] =
    rawSteps.length > 0
      ? rawSteps.map((step, sIdx) => {
          const stepDef = def.processSteps[sIdx]
          const fallbackUrl =
            typeof step.mediaUrl === 'string' && step.mediaUrl.trim().length > 0
              ? step.mediaUrl.trim()
              : stepDef?.mediaUrl || fallbackCover
          const resolvedUrl = extractMediaUrl(step.media, fallbackUrl)

          return {
            title: step.title || stepDef?.title || `Step ${sIdx + 1}`,
            description: step.description || stepDef?.description || '',
            mediaUrl: resolvedUrl,
            mediaKind: detectMediaKind(step.media, resolvedUrl, step.mediaType),
          }
        })
      : def.processSteps

  const gallery: ProjectGalleryItem[] =
    rawGallery.length > 0
      ? rawGallery.reduce<ProjectGalleryItem[]>((acc, item, gIdx) => {
          const gDef = def.gallery[gIdx]
          const fallbackUrl =
            typeof item.mediaUrl === 'string' && item.mediaUrl.trim().length > 0
              ? item.mediaUrl.trim()
              : gDef?.mediaUrl || ''
          const resolvedUrl = extractMediaUrl(item.media, fallbackUrl)
          if (!resolvedUrl) return acc
          acc.push({
            title: item.title || gDef?.title || undefined,
            caption: item.caption || gDef?.caption || undefined,
            mediaUrl: resolvedUrl,
            mediaKind: detectMediaKind(item.media, resolvedUrl, item.mediaType),
          })
          return acc
        }, [])
      : def.gallery

  return {
    id: String(doc.id),
    slug: doc.slug,
    title: doc.title || def.title,
    category: doc.category || def.category,
    year: doc.year || def.year,
    featured: Boolean(doc.featured),
    summary: doc.summary || def.summary,
    role: doc.role || def.role,
    client: doc.client || def.client,
    coverUrl: extractMediaUrl(doc.coverImage, fallbackCover),
    tags: rawTags.length > 0 ? rawTags.map((t) => t.label).filter(Boolean) : def.tags,
    tools: rawTools.length > 0 ? rawTools.map((t) => t.name).filter(Boolean) : def.tools,
    processSteps,
    gallery,
  }
}

export async function getPortfolioHeroData(locale: Locale): Promise<{
  hero: HeroContent
  navigation: NavigationContent
  about: AboutContent
  contact: ContactContent
  projects: ProjectItem[]
}> {
  'use cache'
  cacheTag('hero', 'navigation', 'about', 'contact', 'projects')
  cacheLife('minutes')

  const fallbackHero = DEFAULT_HERO[locale]
  const fallbackNav = DEFAULT_NAVIGATION[locale]
  const fallbackAbout = DEFAULT_ABOUT[locale]
  const fallbackContact = DEFAULT_CONTACT[locale]
  const fallbackProjects = DEFAULT_PROJECTS[locale]

  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    const [heroDoc, navDoc, aboutDoc, contactDoc, projectsResult] = await Promise.all([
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
      payload.findGlobal({
        slug: 'about',
        locale,
        depth: 1,
      }),
      payload
        .findGlobal({
          slug: 'contact',
          locale,
          depth: 0,
        })
        .catch(() => null),
      payload.find({
        collection: 'projects',
        locale,
        depth: 1,
        sort: 'order',
        limit: 24,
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

    const rawSoftwareIcons = Array.isArray(aboutDoc?.softwareIcons) ? aboutDoc.softwareIcons : []
    const rawCards = Array.isArray(aboutDoc?.studioCards) ? aboutDoc.studioCards : []

    const softwareIcons: AboutSoftwareIcon[] = rawSoftwareIcons.reduce<AboutSoftwareIcon[]>(
      (acc, item) => {
        const iconUrl = extractMediaUrl(item.icon, '')
        if (!iconUrl) return acc
        acc.push({
          name: item.name || '',
          iconUrl,
        })
        return acc
      },
      [],
    )

    const studioCards: AboutStudioCard[] =
      rawCards.length > 0
        ? rawCards.map((card, idx) => {
            const def = fallbackAbout.studioCards[idx] ?? fallbackAbout.studioCards[0]
            const fallbackPath =
              typeof card.fallbackImage === 'string' && card.fallbackImage.trim().length > 0
                ? card.fallbackImage.trim()
                : def.imageUrl
            const uploadedUrl = extractMediaUrl(card.image, '')
            return {
              tag: card.tag || def.tag,
              title: card.title || def.title,
              caption: card.caption || def.caption,
              imageUrl: uploadedUrl || fallbackPath,
              tone: card.tone || def.tone,
              isUploaded: Boolean(uploadedUrl),
            }
          })
        : fallbackAbout.studioCards

    const about: AboutContent = {
      eyebrow: aboutDoc?.eyebrow || fallbackAbout.eyebrow,
      headingAccent: aboutDoc?.headingAccent || fallbackAbout.headingAccent,
      manifesto: aboutDoc?.manifesto || fallbackAbout.manifesto,
      bio: aboutDoc?.bio || fallbackAbout.bio,
      locationLabel: aboutDoc?.locationLabel || fallbackAbout.locationLabel,
      availabilityLabel: aboutDoc?.availabilityLabel || fallbackAbout.availabilityLabel,
      softwareIcons,
      studioCards,
    }

    const rawSocials = Array.isArray(contactDoc?.socials) ? contactDoc.socials : []
    const contact: ContactContent = {
      eyebrow: fallbackContact.eyebrow,
      headingLine1: contactDoc?.headingLine1 || fallbackContact.headingLine1,
      headingAccent: contactDoc?.headingAccent || fallbackContact.headingAccent,
      intro: contactDoc?.intro || fallbackContact.intro,
      email: contactDoc?.email || fallbackContact.email,
      location: fallbackContact.location,
      availability: fallbackContact.availability,
      projectTypes: fallbackContact.projectTypes,
      socials:
        rawSocials.length > 0
          ? rawSocials.map((s) => ({
              id: s.platformId || 'instagram',
              platform: s.platform || '',
              handle: s.handle || '',
              href: s.href || '#',
            }))
          : fallbackContact.socials,
    }

    const projectDocs = Array.isArray(projectsResult?.docs) ? projectsResult.docs : []
    const projects: ProjectItem[] =
      projectDocs.length > 0
        ? projectDocs.map((doc, idx) => mapPayloadProject(doc, fallbackProjects, idx))
        : fallbackProjects

    return { hero, navigation, about, contact, projects }
  } catch (err) {
    console.warn('Payload fetch failed, using defaults:', err)
    return {
      hero: fallbackHero,
      navigation: fallbackNav,
      about: fallbackAbout,
      contact: fallbackContact,
      projects: fallbackProjects,
    }
  }
}

export async function getProjectDetailData(
  locale: Locale,
  slug: string,
): Promise<{
  project: ProjectItem | null
  nextProject: ProjectItem | null
  prevProject: ProjectItem | null
  navigation: NavigationContent
}> {
  'use cache'
  cacheTag('projects', 'navigation')
  cacheLife('minutes')

  const { projects, navigation } = await getPortfolioHeroData(locale)
  const currentIndex = projects.findIndex((item) => item.slug === slug)

  if (currentIndex === -1) {
    return { project: null, nextProject: null, prevProject: null, navigation }
  }

  const project = projects[currentIndex]
  const nextProject =
    projects.length > 1 ? projects[(currentIndex + 1) % projects.length] : null
  const prevProject =
    projects.length > 1
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null

  return { project, nextProject, prevProject, navigation }
}

export async function getAllProjectSlugs(): Promise<string[]> {
  'use cache'
  cacheTag('projects')
  cacheLife('minutes')

  const { projects } = await getPortfolioHeroData('en')
  return projects.map((p) => p.slug)
}
