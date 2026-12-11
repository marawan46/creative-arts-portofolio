'use client'

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  ViewTransition,
} from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  Film,
  Wrench,
  X,
} from 'lucide-react'
import {
  PROJECT_CATEGORY_LABELS,
  type Locale,
  type ProjectItem,
  type ProjectMediaKind,
} from '@/lib/hero-defaults'

interface ProjectDetailViewProps {
  locale: Locale
  project: ProjectItem
  nextProject: ProjectItem | null
}

interface CaseStudySlide {
  id: string
  kind: 'overview' | 'process' | 'gallery'
  eyebrow: string
  title: string
  description: string
  mediaUrl: string
  mediaKind: ProjectMediaKind
}

export function ProjectDetailView({
  locale,
  project,
  nextProject,
}: ProjectDetailViewProps) {
  const isRtl = locale === 'ar'
  const categoryLabel = PROJECT_CATEGORY_LABELS[locale][project.category]
  const otherLocale: Locale = isRtl ? 'en' : 'ar'

  // Build ordered case-study deck:
  // Slide 01 = Project Overview (ViewTransition anchor from ZoomSlider)
  // Slides 02..N = Process Steps (title + description + image/video)
  // Remaining slides = Additional Gallery images/videos (deduplicated against cover)
  const slides = useMemo<CaseStudySlide[]>(() => {
    const list: CaseStudySlide[] = [
      {
        id: 'overview',
        kind: 'overview',
        eyebrow: isRtl ? 'نظرة عامة' : 'Overview',
        title: project.title,
        description: project.summary,
        mediaUrl: project.coverUrl,
        mediaKind: 'image',
      },
    ]

    project.processSteps.forEach((step, idx) => {
      list.push({
        id: `step-${idx}`,
        kind: 'process',
        eyebrow: isRtl
          ? `الخطوة ${String(idx + 1).padStart(2, '0')} · مراحل العمل`
          : `Step ${String(idx + 1).padStart(2, '0')} · Process`,
        title: step.title,
        description: step.description,
        mediaUrl: step.mediaUrl,
        mediaKind: step.mediaKind,
      })
    })

    const usedUrls = new Set(list.map((s) => s.mediaUrl))
    project.gallery.forEach((item, idx) => {
      if (usedUrls.has(item.mediaUrl) && item.mediaKind === 'image') return
      usedUrls.add(item.mediaUrl)
      list.push({
        id: `gallery-${idx}`,
        kind: 'gallery',
        eyebrow: isRtl ? 'النتيجة النهائية · معرض' : 'Final Showcase · Media',
        title: item.title || project.title,
        description: item.caption || project.summary,
        mediaUrl: item.mediaUrl,
        mediaKind: item.mediaKind,
      })
    })

    return list
  }, [isRtl, project])

  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const textGroupRef = useRef<HTMLDivElement | null>(null)
  const wheelLockRef = useRef(0)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)

  const totalSlides = slides.length
  const activeSlide = slides[activeIndex] ?? slides[0]

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex))
      setActiveIndex(clamped)
    },
    [totalSlides],
  )

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : prev))
  }, [totalSlides])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev))
  }, [])

  // GSAP vertical-cut editorial text animation whenever step changes
  useEffect(() => {
    const group = textGroupRef.current
    if (!group) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const targets = group.querySelectorAll('[data-slide-reveal]')
    if (!targets.length) return

    gsap.killTweensOf(targets)
    gsap.fromTo(
      targets,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
      },
    )
  }, [activeIndex])

  // Keyboard navigation + Escape to close Lightbox
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false)
        return
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        goNext()
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        goPrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        if (isRtl) goPrev()
        else goNext()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        if (isRtl) goNext()
        else goPrev()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goNext, goPrev, isRtl, lightboxOpen])

  // Smooth debounced mouse-wheel step switching on the showcase stage
  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      if (lightboxOpen) return
      const now = Date.now()
      if (now - wheelLockRef.current < 420) return

      const primaryDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? isRtl
            ? -e.deltaX
            : e.deltaX
          : e.deltaY

      if (Math.abs(primaryDelta) < 18) return

      wheelLockRef.current = now
      if (primaryDelta > 0) goNext()
      else goPrev()
    },
    [goNext, goPrev, isRtl, lightboxOpen],
  )

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0]
    if (!touch) return
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current
    const touch = e.changedTouches[0]
    touchStartRef.current = null
    if (!start || !touch) return

    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy)) return

    const forward = isRtl ? dx > 0 : dx < 0
    if (forward) goNext()
    else goPrev()
  }

  // Responsive card track step offset (percentage of card slot width)
  const slideOffsetExpr = isRtl
    ? `translate3d(calc(${activeIndex} * (var(--card-slot))), 0, 0)`
    : `translate3d(calc(-${activeIndex} * (var(--card-slot))), 0, 0)`

  return (
    <div
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-svh w-full flex-col overflow-x-hidden bg-[#F3F5F3] text-[#0F1110]"
    >
      {/* Subtle Studio Green ambient studio wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 end-[10%] z-0 h-[460px] w-[460px] rounded-full opacity-45 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(22,156,75,0.18) 0%, rgba(243,245,243,0) 72%)',
        }}
      />

      {/* Minimal Top Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 pt-6 pb-3 sm:px-10 sm:pt-8">
        <Link
          href={`/${locale}#work`}
          transitionTypes={['nav-back']}
          className="group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#0F1110]/12 bg-white/80 px-4 py-2 text-xs font-semibold text-[#0F1110] backdrop-blur-md transition-colors duration-200 hover:border-[#169C4B] hover:text-[#169C4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#169C4B]"
        >
          {isRtl ? (
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          ) : (
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          )}
          <span>{isRtl ? 'العودة للأعمال' : 'Back to work'}</span>
        </Link>

        {/* Project Category & Year */}
        <div className="hidden items-center gap-2.5 text-xs font-semibold text-[#5A605C] sm:flex">
          <span className="h-2 w-2 rounded-[2px] bg-[#169C4B]" />
          <span
            className={
              isRtl
                ? 'font-[family-name:var(--font-arabic-sans)] tracking-normal'
                : 'font-[family-name:var(--font-mono)] uppercase tracking-[0.14em]'
            }
          >
            {categoryLabel} · {project.year}
          </span>
        </div>

        {/* Language Switcher keeping the same project slug */}
        <Link
          href={`/${otherLocale}/projects/${project.slug}`}
          className="inline-flex min-h-[42px] items-center rounded-full border border-[#0F1110]/12 bg-white/80 px-4 py-2 text-xs font-semibold text-[#0F1110] backdrop-blur-md transition-colors duration-200 hover:border-[#169C4B] hover:text-[#169C4B]"
        >
          {isRtl ? 'EN' : 'العربية'}
        </Link>
      </header>

      {/* MAIN CASE STUDY STAGE: Vertical Step Rail | Editorial Title + Desc + Tools | Focal + Peeking Media Track */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-6 sm:px-10 lg:py-8">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[56px_minmax(300px,430px)_1fr] lg:gap-10">
          {/* 1. STEP INDICATOR RAIL (Horizontal on Mobile, Vertical Timeline on Desktop) */}
          <nav
            aria-label={isRtl ? 'خطوات المشروع' : 'Project steps'}
            className="relative flex flex-row items-center justify-center gap-4 lg:h-[420px] lg:flex-col lg:justify-between lg:gap-0"
          >
            {/* Connecting Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-6 right-6 h-px -translate-y-1/2 bg-[#0F1110]/18 lg:top-4 lg:bottom-4 lg:left-1/2 lg:right-auto lg:h-auto lg:w-px lg:-translate-x-1/2 lg:translate-y-0"
            />

            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex
              const isPassed = idx < activeIndex
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  aria-label={`${idx + 1}. ${slide.title}`}
                  title={`${idx + 1}. ${slide.title}`}
                  className="group relative z-10 flex h-10 w-10 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#169C4B]"
                >
                  <span
                    className={`flex items-center justify-center rounded-full font-[family-name:var(--font-mono)] transition-all duration-300 ${
                      isActive
                        ? 'h-9 w-9 bg-[#169C4B] text-xs font-bold text-white shadow-[0_10px_24px_rgba(22,156,75,0.34)]'
                        : isPassed
                          ? 'h-3 w-3 bg-[#0F1110] group-hover:scale-125 group-hover:bg-[#169C4B]'
                          : 'h-2.5 w-2.5 bg-[#0F1110]/45 group-hover:scale-125 group-hover:bg-[#169C4B]'
                    }`}
                  >
                    {isActive ? idx + 1 : null}
                  </span>
                </button>
              )
            })}
          </nav>

          {/* 2. EDITORIAL TEXT COLUMN (Step Title, Description, Tools, Fullscreen CTA & Controls) */}
          <div ref={textGroupRef} className="flex flex-col items-start">
            {/* Step Eyebrow */}
            <div
              data-slide-reveal
              className="mb-3 flex items-center gap-2.5 text-xs font-semibold text-[#169C4B]"
            >
              <span className="font-[family-name:var(--font-mono)]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
              <span className="text-[#0F1110]/25">·</span>
              <span
                className={
                  isRtl
                    ? 'font-[family-name:var(--font-arabic-sans)] text-sm tracking-normal text-[#444946]'
                    : 'font-[family-name:var(--font-mono)] uppercase tracking-[0.14em] text-[#444946]'
                }
              >
                {activeSlide.eyebrow}
              </span>
            </div>

            {/* Active Slide Title (ViewTransition morph target on Slide 0 / Overview) */}
            <div className="cut-mask py-1">
              {activeIndex === 0 ? (
                <ViewTransition
                  name={`project-title-${project.slug}`}
                  share="morph"
                  default="none"
                >
                  <h1
                    data-slide-reveal
                    className={`font-extrabold text-[#0F1110] ${
                      isRtl
                        ? 'font-[family-name:var(--font-arabic-sans)] text-4xl leading-[1.2] tracking-normal sm:text-5xl'
                        : 'font-[family-name:var(--font-display)] text-4xl leading-[1.03] tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem]'
                    }`}
                  >
                    {activeSlide.title}
                  </h1>
                </ViewTransition>
              ) : (
                <h2
                  data-slide-reveal
                  className={`font-extrabold text-[#0F1110] ${
                    isRtl
                      ? 'font-[family-name:var(--font-arabic-sans)] text-3xl leading-[1.24] tracking-normal sm:text-4xl lg:text-5xl'
                      : 'font-[family-name:var(--font-display)] text-3xl leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-[3rem]'
                  }`}
                >
                  {activeSlide.title}
                </h2>
              )}
            </div>

            {/* Active Slide Description */}
            <p
              data-slide-reveal
              className="mt-4 max-w-md text-sm leading-relaxed text-[#444946] sm:text-base"
            >
              {activeSlide.description}
            </p>

            {/* Tools Strip */}
            {project.tools.length > 0 ? (
              <div data-slide-reveal className="mt-6 w-full">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[#707672]">
                  <Wrench className="h-3.5 w-3.5 text-[#169C4B]" />
                  <span
                    className={
                      isRtl
                        ? 'font-[family-name:var(--font-arabic-sans)] text-xs tracking-normal'
                        : 'font-[family-name:var(--font-mono)] tracking-[0.14em]'
                    }
                  >
                    {isRtl ? 'الأدوات المستخدمة' : 'Tools'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#0F1110]/12 bg-white px-3 py-1 text-xs font-medium text-[#0F1110]"
                    >
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#169C4B]" />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Primary CTA (Fullscreen Zoom) + Step Prev / Next Controls */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-lg bg-[#0F1110] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-white transition-all duration-200 hover:bg-[#169C4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#169C4B]"
              >
                <Expand className="h-3.5 w-3.5" />
                <span className={isRtl ? 'font-[family-name:var(--font-arabic-sans)] tracking-normal text-sm' : ''}>
                  {activeSlide.mediaKind === 'video'
                    ? isRtl
                      ? 'تشغيل الفيديو بالكامل'
                      : 'Watch Fullscreen'
                    : isRtl
                      ? 'عرض بالحجم الكامل'
                      : 'Inspect Artwork'}
                </span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={activeIndex === 0}
                  aria-label={isRtl ? 'الخطوة السابقة' : 'Previous step'}
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#0F1110]/15 bg-white text-[#0F1110] transition-colors duration-200 hover:border-[#169C4B] hover:text-[#169C4B] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  {isRtl ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  disabled={activeIndex === totalSlides - 1}
                  aria-label={isRtl ? 'الخطوة التالية' : 'Next step'}
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#0F1110]/15 bg-white text-[#0F1110] transition-colors duration-200 hover:border-[#169C4B] hover:text-[#169C4B] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  {isRtl ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* 3. FOCAL + PEEKING HORIZONTAL MEDIA TRACK (matches reference card stack!) */}
          <div className="relative w-full overflow-hidden py-4 lg:-me-10 lg:pe-10">
            <div
              className="flex items-center gap-5 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-7 [--card-slot:calc(78vw+20px)] sm:[--card-slot:calc(400px+28px)] xl:[--card-slot:calc(480px+28px)]"
              style={{ transform: slideOffsetExpr }}
            >
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex
                const isOverviewCover = idx === 0

                const mediaFitClass = isActive ? 'object-contain' : 'object-cover'

                const mediaVisual =
                  slide.mediaKind === 'video' ? (
                    <video
                      src={slide.mediaUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className={`h-full w-full ${mediaFitClass}`}
                    />
                  ) : (
                    <img
                      src={slide.mediaUrl}
                      alt={slide.title}
                      draggable={false}
                      className={`h-full w-full select-none ${mediaFitClass} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]`}
                    />
                  )

                const cardSizeClass = isActive
                  ? 'aspect-square w-[78vw] border-[#0F1110]/12 bg-[#161917] shadow-[0_28px_70px_rgba(15,17,16,0.18)] sm:w-[400px] xl:w-[480px]'
                  : 'h-[62vw] max-h-[340px] min-h-[240px] w-[78vw] border-[#0F1110]/8 bg-[#1B1F1D] opacity-80 shadow-[0_14px_34px_rgba(15,17,16,0.1)] hover:opacity-100 sm:h-[330px] sm:max-h-none sm:w-[400px] xl:h-[395px] xl:w-[480px]'

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      if (isActive) setLightboxOpen(true)
                      else goToSlide(idx)
                    }}
                    aria-label={
                      isActive
                        ? isRtl
                          ? `تكبير ${slide.title}`
                          : `Inspect ${slide.title}`
                        : isRtl
                          ? `الانتقال إلى ${slide.title}`
                          : `Go to ${slide.title}`
                    }
                    className={`group relative shrink-0 cursor-pointer overflow-hidden rounded-[22px] border text-start transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#169C4B] ${cardSizeClass}`}
                  >
                    {isOverviewCover ? (
                      <ViewTransition
                        name={`project-cover-${project.slug}`}
                        share="morph"
                        default="none"
                      >
                        <div className="relative h-full w-full overflow-hidden">
                          {mediaVisual}
                        </div>
                      </ViewTransition>
                    ) : (
                      <div className="relative h-full w-full overflow-hidden">
                        {mediaVisual}
                      </div>
                    )}

                    {/* Studio Green top accent hairline on active focal card */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#169C4B] transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Subtle step badge + video indicator */}
                    <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#0F1110]/75 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-white backdrop-blur-md">
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      {slide.mediaKind === 'video' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#169C4B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                          <Film className="h-3 w-3" />
                          <span>Video</span>
                        </span>
                      ) : null}
                    </div>

                    {/* Subtle peeking card label */}
                    {!isActive ? (
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0D0C]/80 via-[#0B0D0C]/35 to-transparent p-5">
                        <p className="text-xs font-semibold text-white/90 line-clamp-1">
                          {slide.title}
                        </p>
                      </div>
                    ) : null}
                  </button>
                )
              })}

              {/* End-of-Deck Peeking Card: Next Project Portal with ViewTransition */}
              {nextProject ? (
                <Link
                  href={`/${locale}/projects/${nextProject.slug}`}
                  transitionTypes={['nav-forward']}
                  className="group relative flex h-[62vw] max-h-[340px] min-h-[240px] w-[72vw] shrink-0 flex-col justify-between overflow-hidden rounded-[22px] border border-[#0F1110]/15 bg-[#0F1110] p-6 text-white shadow-[0_18px_45px_rgba(15,17,16,0.18)] transition-all duration-300 hover:border-[#22C55E] sm:h-[330px] sm:max-h-none sm:w-[320px] xl:h-[395px] xl:w-[340px]"
                >
                  <ViewTransition
                    name={`project-cover-${nextProject.slug}`}
                    share="morph"
                    default="none"
                  >
                    <img
                      src={nextProject.coverUrl}
                      alt={nextProject.title}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-50"
                    />
                  </ViewTransition>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D0C] via-[#0B0D0C]/65 to-[#0B0D0C]/35"
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#22C55E]">
                      {isRtl ? 'المشروع التالي' : 'Next Project'}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-200 group-hover:border-[#22C55E] group-hover:bg-[#169C4B]">
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                    </span>
                  </div>

                  <div className="relative z-10">
                    <p
                      className={`text-2xl font-extrabold text-white ${
                        isRtl
                          ? 'font-[family-name:var(--font-arabic-sans)] tracking-normal'
                          : 'font-[family-name:var(--font-display)] tracking-[-0.025em]'
                      }`}
                    >
                      {nextProject.title}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs text-white/70">
                      {nextProject.summary}
                    </p>
                  </div>
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </main>

      {/* Subtle Bottom Helper Strip */}
      <footer className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pb-5 text-[11px] text-[#707672] sm:px-10">
        <span>
          {isRtl
            ? 'استخدم عجلة الماوس أو الأسهم للتنقل بين الخطوات'
            : 'Scroll, use arrow keys, or click any card to move through steps'}
        </span>
        {nextProject ? (
          <Link
            href={`/${locale}/projects/${nextProject.slug}`}
            transitionTypes={['nav-forward']}
            className="inline-flex items-center gap-1.5 font-semibold text-[#0F1110] transition-colors hover:text-[#169C4B]"
          >
            <span>
              {isRtl ? `التالي: ${nextProject.title}` : `Next: ${nextProject.title}`}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
          </Link>
        ) : null}
      </footer>

      {/* FULLSCREEN LIGHTBOX (Image Zoom & Full Video Controls) */}
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeSlide.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0D0C]/95 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90svh] w-full max-w-5xl flex-col items-center"
          >
            <div className="mb-4 flex w-full items-center justify-between gap-4 text-white">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#22C55E]">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')} · {activeSlide.eyebrow}
                </p>
                <p className="mt-0.5 text-base font-bold sm:text-lg">{activeSlide.title}</p>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={isRtl ? 'إغلاق العرض' : 'Close fullscreen view'}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:border-[#22C55E] hover:bg-[#169C4B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex max-h-[76svh] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#141715]">
              {activeSlide.mediaKind === 'video' ? (
                <video
                  src={activeSlide.mediaUrl}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[76svh] w-full object-contain"
                />
              ) : (
                <img
                  src={activeSlide.mediaUrl}
                  alt={activeSlide.title}
                  className="max-h-[76svh] w-auto max-w-full object-contain"
                />
              )}
            </div>

            {activeSlide.description ? (
              <p className="mt-3 max-w-2xl text-center text-xs text-white/70 sm:text-sm">
                {activeSlide.description}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}
