'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Navbar } from './Navbar'
import { GeminiGradientBackground } from './GeminiGradientBackground'
import { BrushRevealCanvas } from './BrushRevealCanvas'
import { FloatingStudioIcons } from './FloatingStudioIcons'
import { CreativeCta } from './CreativeCta'
import { isStudioReady, STUDIO_READY_EVENT } from '@/components/ui/StudioPreloader'
import type { HeroContent, Locale, NavigationContent } from '@/lib/hero-defaults'

interface HeroSectionProps {
  locale: Locale
  hero: HeroContent
  navigation: NavigationContent
}

export function HeroSection({ locale, hero, navigation }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null)
  const isRtl = locale === 'ar'

  // GSAP Vertical Cut Text Reveal (waits for preloader curtain lift on first visit)
  useEffect(() => {
    const root = heroRef.current
    if (!root) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let ctx: gsap.Context | null = null
    let started = false

    const cutLines = root.querySelectorAll('[data-cut-line]')
    const ctaBlock = root.querySelector('[data-cta-reveal]')
    gsap.set(cutLines, { yPercent: 118, opacity: 0.001 })
    if (ctaBlock) gsap.set(ctaBlock, { y: 24, opacity: 0 })

    const playReveal = () => {
      if (started) return
      started = true

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

        tl.to(
          cutLines,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power4.out',
          },
          0.12,
        )

        if (ctaBlock) {
          tl.to(
            ctaBlock,
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
            },
            0.46,
          )
        }
      }, heroRef)
    }

    if (isStudioReady()) {
      playReveal()
    } else {
      window.addEventListener(STUDIO_READY_EVENT, playReveal, { once: true })
    }

    const fallbackTimer = window.setTimeout(playReveal, 4800)

    return () => {
      window.removeEventListener(STUDIO_READY_EVENT, playReveal)
      window.clearTimeout(fallbackTimer)
      ctx?.revert()
    }
  }, [locale])

  return (
    <section
      ref={heroRef}
      aria-label={isRtl ? 'القسم الرئيسي' : 'Hero'}
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-[#F5F7F5]"
    >
      {/* Luminous Gemini-style moving aurora/mesh gradient (Monochrome + Studio Green #169C4B) */}
      <GeminiGradientBackground className="z-0" />

      {/* Top Navigation with Payload links + EN/AR Switcher */}
      <Navbar locale={locale} navigation={navigation} />

      {/* Full-hero GSAP MotionPath icons layer — automatically mirrors for RTL! */}
      <FloatingStudioIcons icons={hero.icons} isRtl={isRtl} />

      {/* Main Responsive 2-Column Hero Stage — logical grid automatically flips for RTL/LTR */}
      <div className="relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-end gap-4 px-5 pt-6 sm:px-8 lg:grid-cols-12 lg:gap-2 lg:pt-2">
        {/* START COLUMN (Left in LTR / Right in RTL): Greeting -> Two-Font Job Title -> Creative CTAs */}
        <div className="relative z-15 flex flex-col items-start lg:col-span-5 lg:self-center lg:pb-12">
          {/* 1. Friendly Greeting with Name (Vertical Cut Reveal) */}
          <div className="cut-mask mb-2 py-1">
            <p
              data-cut-line
              className={`flex items-center gap-2.5 text-base font-medium text-[#444946] sm:text-lg lg:text-xl ${
                isRtl
                  ? 'font-[family-name:var(--font-arabic-sans)] tracking-normal'
                  : 'tracking-[-0.01em]'
              }`}
            >
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#169C4B]"
              />
              <span>
                {hero.greetingPrefix}{' '}
                <strong className="font-bold text-[#0F1110]">{hero.name}</strong>
              </span>
            </p>
          </div>

          {/* 2. Job Title in Two Contrasting Font Faces (EN: Outfit + Caveat | AR: Cairo + Aref Ruqaa) */}
          <h1 className="w-full">
            {/* Line 1: Clean bold geometric sans */}
            <span
              className={`cut-mask pt-1 ${
                isRtl ? 'pb-3 sm:pb-4' : '-mb-3 pb-4 sm:-mb-4 sm:pb-5'
              }`}
            >
              <span
                data-cut-line
                className={`block font-extrabold text-[#0F1110] ${
                  isRtl
                    ? 'font-[family-name:var(--font-arabic-sans)] text-[clamp(2.5rem,9vw,4.35rem)] leading-[1.22] tracking-normal'
                    : 'font-[family-name:var(--font-display)] text-[clamp(3.2rem,11vw,5.6rem)] lowercase leading-[1.08] tracking-[-0.04em]'
                }`}
              >
                {hero.titleLine1}
              </span>
            </span>

            {/* Line 2: Expressive artistic script indented logically toward end edge */}
            <span className="cut-mask py-2 ps-2 pe-4 sm:ps-8 lg:ps-6 xl:ps-10">
              <span
                data-cut-line
                className={`block whitespace-nowrap font-bold text-[#169C4B] ${
                  isRtl
                    ? 'font-[family-name:var(--font-arabic-script)] text-[clamp(2.6rem,9vw,4.4rem)] leading-[1.42] tracking-normal'
                    : 'font-[family-name:var(--font-script)] text-[clamp(2.4rem,8.5vw,3.9rem)] lowercase leading-[1.08] tracking-[-0.01em] lg:text-[clamp(3.1rem,4.1vw,4.6rem)]'
                }`}
              >
                {hero.titleLine2}
              </span>
            </span>
          </h1>

          {/* 3. Two Creative CTA Buttons */}
          <div data-cta-reveal className="mt-7 sm:mt-9">
            <CreativeCta
              primaryHref={hero.primaryCtaHref}
              primaryLabel={hero.primaryCtaLabel}
              secondaryHref={hero.secondaryCtaHref}
              secondaryLabel={hero.secondaryCtaLabel}
              isRtl={isRtl}
            />
          </div>
        </div>

        {/* END COLUMN (Right in LTR / Left in RTL): Big Frameless Bottom-Pinned Brush Portrait */}
        <div className="relative z-20 flex h-full items-end justify-center self-end lg:col-span-7 lg:justify-end">
          <div className="relative w-full max-w-[460px] sm:max-w-[560px] lg:max-w-[740px] xl:max-w-[820px]">
            <div className="relative h-[52dvh] min-h-[380px] w-full sm:h-[62dvh] lg:h-[88dvh] lg:min-h-[620px] lg:max-h-[920px]">
              <BrushRevealCanvas
                baseSrc={hero.baseImageUrl}
                revealSrc={hero.revealImageUrl}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
