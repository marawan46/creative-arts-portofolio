import React from 'react'
import { notFound } from 'next/navigation'
import { HeroSection } from '@/components/hero/HeroSection'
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

  const { hero, navigation } = await getPortfolioHeroData(locale)

  return (
    <main>
      <HeroSection locale={locale} hero={hero} navigation={navigation} />
    </main>
  )
}
