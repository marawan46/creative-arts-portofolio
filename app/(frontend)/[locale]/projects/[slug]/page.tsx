import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectDetailView } from '@/components/projects/ProjectDetailView'
import { isLocale, LOCALES } from '@/lib/hero-defaults'
import { getAllProjectSlugs, getPortfolioHeroData, getProjectDetailData } from '@/lib/payload-data'

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs()
  return LOCALES.flatMap((locale) =>
    slugs.map((slug) => ({
      locale,
      slug,
    })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}

  const [{ project }, { hero }] = await Promise.all([
    getProjectDetailData(locale, slug),
    getPortfolioHeroData(locale),
  ])
  if (!project) return {}

  return {
    title: `${project.title} — ${hero.name}`,
    description: project.summary,
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  if (!isLocale(locale)) {
    notFound()
  }

  const { project, nextProject } = await getProjectDetailData(locale, slug)
  if (!project) {
    notFound()
  }

  return (
    <ProjectDetailView
      locale={locale}
      project={project}
      nextProject={nextProject}
    />
  )
}
