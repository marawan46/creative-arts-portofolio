'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin } from 'lucide-react'
import DiagonalMarqueeCarousel, {
  type CardItem,
} from '@/components/ui/great-ui-diagonal-marquee-carousel'
import type { AboutContent, Locale, ProjectItem } from '@/lib/hero-defaults'

gsap.registerPlugin(ScrollTrigger)

interface AboutSectionProps {
  locale: Locale
  about: AboutContent
  projects?: ProjectItem[]
}

/**
 * Minimal, cinematic About Me section (#about):
 * Full-bleed Great UI DiagonalMarqueeCarousel wall showcasing artwork cards,
 * paired with a focused, clean monochrome + Studio Green (#169C4B) text overlay.
 */
export function AboutSection({ locale, about, projects = [] }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const isRtl = locale === 'ar'

  // Feed the diagonal marquee with Marawan's Payload project covers (falling back to studio cards)
  const marqueeCards: CardItem[] =
    projects.length > 0
      ? projects.map((p) => ({
          id: p.slug,
          url: p.coverUrl,
          title: p.title,
        }))
      : about.studioCards.map((c, idx) => ({
          id: `${c.tag}-${idx}`,
          url: c.imageUrl,
          title: c.title,
        }))

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const cutLines = root.querySelectorAll('[data-about-overlay-cut]')
      const fadeItems = root.querySelectorAll('[data-about-overlay-fade]')

      if (cutLines.length) {
        gsap.fromTo(
          cutLines,
          { yPercent: 115, opacity: 0.001 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: root,
              start: 'top 72%',
              once: true,
            },
          },
        )
      }

      if (fadeItems.length) {
        gsap.fromTo(
          fadeItems,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: root,
              start: 'top 72%',
              once: true,
            },
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [locale])

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label={about.eyebrow}
      className="relative flex min-h-[82dvh] w-full items-center justify-center overflow-hidden bg-[#0E110F] sm:min-h-[88dvh]"
    >
      {/* Full-bleed Diagonal Marquee Wall (Great UI) */}
      <DiagonalMarqueeCarousel
        cards={marqueeCards}
        angle={isRtl ? 25 : -25}
        baseSpeed={115}
        alternateDirections
        className="absolute inset-0 h-full w-full"
        fadeClassName="h-28 sm:h-36"
      />

      {/* Focused radial studio vignette so centered overlay text stays razor-sharp without a heavy box */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse 68% 62% at 50% 50%, rgba(12, 15, 13, 0.84) 0%, rgba(12, 15, 13, 0.56) 54%, rgba(12, 15, 13, 0.24) 100%)',
        }}
      />

      {/* Minimal, concise About Me text overlay */}
      <div className="absolute inset-0 z-20 mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center sm:px-10">
        {/* Eyebrow */}
        <div className="cut-mask mb-4 py-0.5">
          <div
            data-about-overlay-cut
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/35 px-4 py-1.5 backdrop-blur-md"
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-[2px] bg-[#169C4B]" />
            <span
              className={`text-xs font-semibold uppercase text-white/90 ${
                isRtl
                  ? 'font-[family-name:var(--font-arabic-sans)] text-sm tracking-normal'
                  : 'font-[family-name:var(--font-mono)] tracking-[0.16em]'
              }`}
            >
              {about.eyebrow}
            </span>
          </div>
        </div>

        {/* Two-font headline matching Hero identity */}
        <h2 className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
          <span className="cut-mask py-1">
            <span
              data-about-overlay-cut
              className={`block font-extrabold text-white ${
                isRtl
                  ? 'font-[family-name:var(--font-arabic-sans)] text-4xl leading-[1.2] tracking-normal sm:text-5xl lg:text-6xl'
                  : 'font-[family-name:var(--font-display)] text-4xl lowercase leading-[1.06] tracking-[-0.04em] sm:text-5xl lg:text-6xl'
              }`}
            >
              {isRtl ? 'مروان البحيري' : 'marawan'}
            </span>
          </span>
          <span className="cut-mask py-1 pe-2">
            <span
              data-about-overlay-cut
              className={`block font-bold text-[#22C55E] ${
                isRtl
                  ? 'font-[family-name:var(--font-arabic-script)] text-3xl leading-[1.42] tracking-normal sm:text-4xl lg:text-5xl'
                  : 'font-[family-name:var(--font-script)] text-4xl lowercase leading-[1.08] sm:text-5xl lg:text-6xl'
              }`}
            >
              {about.headingAccent}
            </span>
          </span>
        </h2>

        {/* Concise About Me statement — clean, readable, not too much */}
        <p
          data-about-overlay-fade
          className={`mt-6 max-w-2xl text-base leading-[1.75] text-white/88 sm:text-xl sm:leading-[1.7] ${
            isRtl ? 'font-[family-name:var(--font-arabic-sans)]' : 'font-medium'
          }`}
        >
          {about.manifesto}
        </p>

        {/* Subtle single-line studio status footer */}
        <div
          data-about-overlay-fade
          className="mt-8 inline-flex flex-wrap items-center justify-center gap-4 rounded-full border border-white/15 bg-black/35 px-5 py-2 text-xs font-medium text-white/85 backdrop-blur-md sm:text-sm"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#22C55E]" />
            <span>{about.locationLabel}</span>
          </span>
          <span aria-hidden="true" className="h-3.5 w-px bg-white/20" />
          <span className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E]/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
            </span>
            <span>{about.availabilityLabel}</span>
          </span>
        </div>
      </div>
    </section>
  )
}
