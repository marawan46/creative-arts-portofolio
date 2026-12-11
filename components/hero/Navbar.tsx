'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react'
import type { Locale, NavigationContent } from '@/lib/hero-defaults'

interface NavbarProps {
  locale: Locale
  navigation: NavigationContent
}

/**
 * Architectural editorial art-studio header powered by Payload CMS Navigation global.
 * Full LTR / RTL logical layout + instant EN / العربية switcher.
 */
export function Navbar({ locale, navigation }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const isRtl = locale === 'ar'
  const nextLocale: Locale = isRtl ? 'en' : 'ar'

  return (
    <header className="relative z-30 w-full border-b border-[#0F100E]/10 bg-[#F5F7F5]/80 backdrop-blur-md">
      <nav
        aria-label={isRtl ? 'التنقل الرئيسي' : 'Primary navigation'}
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-8"
      >
        {/* Studio monogram + signature green square mark */}
        <Link
          href={`/${locale}`}
          className={`group flex items-center gap-2.5 text-lg font-extrabold text-[#0F100E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#169C4B] ${
            isRtl
              ? 'font-[family-name:var(--font-arabic-sans)] tracking-normal'
              : 'font-[family-name:var(--font-display)] tracking-[-0.03em]'
          }`}
        >
          <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#169C4B] transition-transform duration-300 group-hover:rotate-45" />
          <span>{navigation.brandName}</span>
          {navigation.brandTag ? (
            <span
              className={`hidden text-[11px] font-normal text-[#707672] sm:inline ${
                isRtl
                  ? 'font-[family-name:var(--font-arabic-sans)]'
                  : 'font-[family-name:var(--font-mono)]'
              }`}
            >
              {navigation.brandTag}
            </span>
          ) : null}
        </Link>

        {/* Editorial vertical-cut rolling nav links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navigation.links.map((item) => (
            <li key={`${item.href}-${item.label}`}>
              <a
                href={item.href}
                className="group relative block h-6 overflow-hidden text-sm font-medium text-[#444946] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#169C4B]"
              >
                <span className="block leading-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 block translate-y-full leading-6 font-semibold text-[#169C4B] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                >
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions: Language Switcher + CTA + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Instant EN / العربية Switcher */}
          <Link
            href={`/${nextLocale}`}
            hrefLang={nextLocale}
            aria-label={isRtl ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#0F100E]/12 bg-white/75 px-3 py-1.5 text-xs font-semibold text-[#0F100E] transition-colors duration-200 hover:border-[#169C4B] hover:text-[#169C4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#169C4B]"
          >
            <Globe className="h-3.5 w-3.5 text-[#169C4B]" />
            <span
              className={
                isRtl
                  ? 'font-[family-name:var(--font-display)] tracking-wide'
                  : 'font-[family-name:var(--font-arabic-sans)] text-[13px]'
              }
            >
              {isRtl ? 'EN' : 'العربية'}
            </span>
          </Link>

          <a
            href={navigation.ctaHref}
            className="group inline-flex min-h-[40px] items-center gap-2 border border-[#0F100E]/15 bg-white px-3.5 py-1.5 text-sm font-semibold text-[#0F100E] transition-all duration-200 hover:border-[#169C4B] hover:bg-[#169C4B] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#169C4B] sm:px-4"
          >
            <span>{navigation.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 ltr:group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen
                ? isRtl
                  ? 'إغلاق القائمة'
                  : 'Close navigation menu'
                : isRtl
                  ? 'فتح القائمة'
                  : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#0F100E]/15 bg-white text-[#0F100E] transition-colors hover:bg-[#0F100E]/5 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#169C4B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="border-t border-[#0F100E]/10 bg-[#F5F7F5]/98 px-4 py-3 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {navigation.links.map((item) => (
              <li key={`${item.href}-${item.label}`}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center px-3 text-base font-medium text-[#0F100E] transition-colors hover:text-[#169C4B]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
