import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Aref_Ruqaa, Cairo, Caveat, Outfit, Plus_Jakarta_Sans, Space_Mono } from 'next/font/google'
import { isLocale, LOCALES } from '@/lib/hero-defaults'
import { getPortfolioHeroData } from '@/lib/payload-data'
import '../styles.css'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-script',
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
})

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-arabic-sans',
  display: 'swap',
})

const arefRuqaa = Aref_Ruqaa({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-arabic-script',
  display: 'swap',
})

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}

  const { hero, about } = await getPortfolioHeroData(locale)
  const role = [hero.titleLine1, hero.titleLine2].filter(Boolean).join(' ').trim()
  const title = role ? `${hero.name} — ${role}` : hero.name
  const description = about.manifesto || about.bio || title

  return {
    title,
    description,
  }
}

export default async function LocaleRootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) {
    notFound()
  }

  const dir = locale === 'ar' ? 'rtl' : 'ltr'

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${outfit.variable} ${caveat.variable} ${plusJakarta.variable} ${spaceMono.variable} ${cairo.variable} ${arefRuqaa.variable}`}
    >
      <body className="antialiased selection:bg-[#169C4B] selection:text-white">
        {children}
      </body>
    </html>
  )
}
