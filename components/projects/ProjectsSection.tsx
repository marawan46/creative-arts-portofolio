'use client'

import React, { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ZoomSliderComp, type ZoomSliderItem } from '@/components/ui/zoom-slider'
import {
  PROJECT_CATEGORY_LABELS,
  type Locale,
  type ProjectItem,
} from '@/lib/hero-defaults'

gsap.registerPlugin(ScrollTrigger)

interface ProjectsSectionProps {
  locale: Locale
  projects: ProjectItem[]
}

/**
 * Interactive Art & Design Projects Exhibition (#work) powered by ZoomSlider:
 * - Fed directly from localized Payload CMS `projects` (EN LTR & AR RTL).
 * - Preserves React 19.3 / Next.js 16 <ViewTransition> shared-element morphs
 *   (`project-cover-${slug}` & `project-title-${slug}`) + `transitionTypes={['nav-forward']}`
 *   ready for the future project details route (`/${locale}/projects/${slug}`).
 */
export function ProjectsSection({ locale, projects }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const isRtl = locale === 'ar'
  const categoryLabels = PROJECT_CATEGORY_LABELS[locale]

  const sliderData = useMemo<ZoomSliderItem[]>(
    () =>
      projects.map((project, index) => ({
        number: String(index + 1).padStart(2, '0'),
        src: project.coverUrl,
        title: project.title,
        desc: project.summary,
        slug: project.slug,
        href: `/${locale}/projects/${project.slug}`,
        category: categoryLabels[project.category],
        year: project.year,
      })),
    [categoryLabels, locale, projects],
  )

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const cutHeads = root.querySelectorAll('[data-work-cut]')
      if (!cutHeads.length) return

      gsap.fromTo(
        cutHeads,
        { yPercent: 115, opacity: 0.001 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 82%',
            once: true,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [locale])

  const headerContent = (
    <div>
      <div className="cut-mask mb-2 py-0.5">
        <div
          data-work-cut
          className="flex items-center gap-2.5 text-xs font-semibold uppercase text-white/60"
        >
          <span aria-hidden="true" className="h-2 w-2 rounded-[2px] bg-[#22C55E]" />
          <span
            className={
              isRtl
                ? 'font-[family-name:var(--font-arabic-sans)] text-sm tracking-normal'
                : 'font-[family-name:var(--font-mono)] tracking-[0.16em]'
            }
          >
            {isRtl ? 'أعمال مختارة · اسحب أو مرر للاستكشاف' : 'Selected Work · Drag or scroll to explore'}
          </span>
        </div>
      </div>

      <h2 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="cut-mask py-1">
          <span
            data-work-cut
            className={`block font-extrabold text-white ${
              isRtl
                ? 'font-[family-name:var(--font-arabic-sans)] text-3xl leading-[1.2] tracking-normal sm:text-5xl'
                : 'font-[family-name:var(--font-display)] text-3xl lowercase leading-[1.04] tracking-[-0.04em] sm:text-5xl'
            }`}
          >
            {isRtl ? 'معرض' : 'featured'}
          </span>
        </span>
        <span className="cut-mask py-1 pe-3">
          <span
            data-work-cut
            className={`block font-bold text-[#22C55E] ${
              isRtl
                ? 'font-[family-name:var(--font-arabic-script)] text-3xl leading-[1.4] tracking-normal sm:text-5xl'
                : 'font-[family-name:var(--font-script)] text-3xl lowercase leading-[1.06] sm:text-5xl'
            }`}
          >
            {isRtl ? 'المشاريع' : 'projects'}
          </span>
        </span>
      </h2>
    </div>
  )

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-label={isRtl ? 'أعمال مختارة' : 'Selected Work'}
      className="relative w-full border-t border-[#0F1110]/10 bg-[#0B0D0C]"
    >
      <ZoomSliderComp
        sliderData={sliderData}
        headerContent={headerContent}
        scaleOnHover
        textOnHover
        size={1}
        easeScrollPercentage={100}
        isRtl={isRtl}
        viewLabel={isRtl ? 'عرض المشروع' : 'View project'}
      />
    </section>
  )
}
