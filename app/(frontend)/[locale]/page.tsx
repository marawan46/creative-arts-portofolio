import React from 'react'
import { notFound } from 'next/navigation'
import { HeroSection } from '@/components/hero/HeroSection'
import { AboutSection } from '@/components/about/AboutSection'
import { ProjectsSection } from '@/components/projects/ProjectsSection'
import { ContactSection } from '@/components/contact/ContactSection'
import { StudioPreloader } from '@/components/ui/StudioPreloader'
import { isLocale } from '@/lib/hero-defaults'
import { getPortfolioHeroData } from '@/lib/payload-data'

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) {
    notFound()
  }

  const { hero, navigation, about, contact, projects } = await getPortfolioHeroData(locale)
  const criticalHeroAssets = [
    hero.baseImageUrl,
    hero.revealImageUrl,
    ...hero.icons.map((ic) => ic.src),
  ]

  return (
    <>
      <StudioPreloader assetUrls={criticalHeroAssets} />
      <main>
        <HeroSection locale={locale} hero={hero} navigation={navigation} />
        <AboutSection locale={locale} about={about} heroName={hero.name} projects={projects} />
        <ProjectsSection locale={locale} projects={projects} />
        <ContactSection
          locale={locale}
          contact={contact}
          studioName={hero.name}
          locationLabel={about.locationLabel}
          availabilityLabel={about.availabilityLabel}
        />
      </main>
    </>
  )
}
