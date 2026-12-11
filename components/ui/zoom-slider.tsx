'use client'

import React, { useCallback, useEffect, useMemo, useRef, useState, ViewTransition } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

gsap.registerPlugin(SplitText)

const FALLBACK_IMAGES = [
  '/images/projects/project-01.svg',
  '/images/projects/project-02.svg',
  '/images/projects/project-03.svg',
  '/images/projects/project-04.svg',
  '/images/projects/project-05.svg',
  '/images/projects/project-06.svg',
]

const DEFAULT_SLIDER_DATA: ZoomSliderItem[] = [
  {
    number: '01',
    src: FALLBACK_IMAGES[0],
    title: 'NOCTURNE',
    desc: 'Monochrome editorial identity & kinetic poster series',
  },
  {
    number: '02',
    src: FALLBACK_IMAGES[1],
    title: 'VERDANT',
    desc: 'Botanical graphic posters & silkscreen editions',
  },
  {
    number: '03',
    src: FALLBACK_IMAGES[2],
    title: 'KINETICA',
    desc: 'Spatial typography & exhibition wayfinding',
  },
  {
    number: '04',
    src: FALLBACK_IMAGES[3],
    title: 'MONOGRAM',
    desc: 'Minimal visual language for contemporary art space',
  },
  {
    number: '05',
    src: FALLBACK_IMAGES[4],
    title: 'SOLSTICE',
    desc: '3D sculptural forms & motion art direction',
  },
  {
    number: '06',
    src: FALLBACK_IMAGES[5],
    title: 'ECHOES',
    desc: 'Bilingual editorial book & illustrated plates',
  },
]

const SCROLL_PER_PX = 0.85
const LERP_FACTOR = 0.08
const DRAG_LERP_FACTOR = 0.22
const MOMENTUM_FRICTION = 0.92
const MIN_MOMENTUM = 0.1
const DRAG_CLICK_THRESHOLD = 8
const MOBILE_BREAKPOINT = 640
const TABLET_BREAKPOINT = 1025
const SLIDER_BOTTOM_OFFSET = 0

const REDUCED_MOTION_LERP_FACTOR = 1
const REDUCED_MOTION_FADE_DURATION = 0.18

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true

const lerp = (a: number, b: number, n: number): number => a + (b - a) * n

export interface ZoomSliderItem {
  number: string
  src: string
  title: string
  desc: string
  slug?: string
  href?: string
  category?: string
  year?: string
}

interface InternalSliderItem extends ZoomSliderItem {
  isClone: boolean
}

export interface ZoomSliderCompProps {
  sliderData: ZoomSliderItem[]
  title?: string
  subheading?: string
  headerContent?: React.ReactNode
  scaleOnHover?: boolean
  textOnHover?: boolean
  size?: number
  easeScrollPercentage?: number
  isRtl?: boolean
  className?: string
  viewLabel?: string
}

export function ZoomSliderComp({
  sliderData,
  title,
  subheading,
  headerContent,
  scaleOnHover = true,
  textOnHover = true,
  size = 1,
  easeScrollPercentage = 100,
  isRtl = false,
  className,
  viewLabel,
}: ZoomSliderCompProps) {
  // Repeat small datasets once so ultrawide viewports always have a full seamless loop.
  // Cloned slots omit duplicate view-transition names to preserve native ViewTransition morphing.
  const images = useMemo<InternalSliderItem[]>(() => {
    if (!sliderData.length) return []
    const base = sliderData.map((item) => ({ ...item, isClone: false }))
    if (base.length >= 8) return base
    return [...base, ...sliderData.map((item) => ({ ...item, isClone: true }))]
  }, [sliderData])

  const baseCount = sliderData.length || 1

  const containerRef = useRef<HTMLDivElement | null>(null)
  const stripRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const imageWrapRefs = useRef<(HTMLDivElement | null)[]>([])
  const textRefs = useRef<(HTMLDivElement | null)[]>([])

  const [stageWidth, setStageWidth] = useState(1440)
  const [stageHeight, setStageHeight] = useState(840)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [isDraggingUI, setIsDraggingUI] = useState(false)

  const isMobile = stageWidth < MOBILE_BREAKPOINT
  const isTablet = stageWidth >= MOBILE_BREAKPOINT && stageWidth < TABLET_BREAKPOINT

  const resolvedSize = Math.max(0.5, Number(size) || 1)
  const resolvedEaseScrollPercentage = Math.max(20, Number(easeScrollPercentage) || 100)
  const cardWidthMin = (isMobile ? 75 : 190) * resolvedSize
  const cardWidthMax = (isMobile ? 260 : isTablet ? 480 : 640) * resolvedSize
  const cardHeightMax = isMobile
    ? Math.round(stageHeight * 0.56 * resolvedSize)
    : Math.round(stageHeight * 0.72 * resolvedSize)
  const cardHeightMin = (isMobile ? 76 : 56) * resolvedSize
  const cardStep = cardWidthMax

  const stateRef = useRef({
    current: 0,
    target: 0,
    raf: null as number | null,
    isDragging: false,
    didDrag: false,
    dragStartX: 0,
    dragStartY: 0,
    lastX: 0,
    lastY: 0,
    velocity: 0,
    isTouchHorizontal: null as boolean | null,
  })

  const [activeIndex, setActiveIndex] = useState(0)
  const announcedIndexRef = useRef(0)

  // Track stage size cleanly via ResizeObserver (avoids w-screen horizontal overflow)
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const syncSize = () => {
      const rect = container.getBoundingClientRect()
      if (rect.width > 0) setStageWidth(rect.width)
      if (rect.height > 0) setStageHeight(rect.height)
    }

    syncSize()
    const observer = new ResizeObserver(syncSize)
    observer.observe(container)
    window.addEventListener('resize', syncSize)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', syncSize)
    }
  }, [])

  // Sync prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const syncReducedMotion = (event: MediaQueryList | MediaQueryListEvent) => {
      setReduceMotion('matches' in event ? event.matches : prefersReducedMotion())
    }

    if (!mediaQuery) return
    syncReducedMotion(mediaQuery)
    mediaQuery.addEventListener('change', syncReducedMotion)
    return () => mediaQuery.removeEventListener('change', syncReducedMotion)
  }, [])

  const positionCards = useCallback(
    (offset: number) => {
      if (!stripRef.current || !containerRef.current) return

      const cards = Array.from(stripRef.current.children) as HTMLElement[]
      const count = images.length
      if (!count) return

      const loopWidth = count * cardStep
      const containerWidth = containerRef.current.clientWidth || stageWidth
      const containerHeight = containerRef.current.clientHeight || stageHeight
      const bottom = containerHeight - SLIDER_BOTTOM_OFFSET
      const easingDistance = 2 * containerWidth * (resolvedEaseScrollPercentage / 100)

      const mapVtoX = (value: number) => {
        if (value <= 0) return 0
        if (value >= easingDistance) return value - easingDistance / 2
        return (value * value) / (2 * easingDistance)
      }

      const normalizedOffset = ((offset % loopWidth) + loopWidth) % loopWidth
      const startIndex = Math.floor(normalizedOffset / cardStep)
      const fractionalOffset = (normalizedOffset % cardStep) / cardStep

      for (let index = 0; index < count; index += 1) {
        const cardIndex = (startIndex + index) % count
        const visualOffset = (index - fractionalOffset) * cardStep
        const currentX = mapVtoX(visualOffset)
        const nextX = mapVtoX(visualOffset + cardStep)
        const visualWidth = Math.max(0, nextX - currentX)
        const scale = Math.min(1, visualWidth / cardWidthMax)
        const cardHeight = cardHeightMin + scale * (cardHeightMax - cardHeightMin)
        const y = bottom - cardHeight

        const cardEl = cards[cardIndex]
        if (!cardEl) continue

        cardEl.style.transform = `translate3d(${currentX}px, ${y}px, 0)`

        const imageWrap = imageWrapRefs.current[cardIndex]
        if (!imageWrap) continue

        imageWrap.style.width = `${visualWidth}px`
        imageWrap.style.height = `${cardHeight}px`
      }
    },
    [
      cardHeightMax,
      cardHeightMin,
      cardStep,
      cardWidthMax,
      images.length,
      resolvedEaseScrollPercentage,
      stageHeight,
      stageWidth,
    ],
  )

  const stepSlider = useCallback(
    (direction: 1 | -1) => {
      stateRef.current.velocity = 0
      stateRef.current.target += direction * cardStep
    },
    [cardStep],
  )

  useEffect(() => {
    const container = containerRef.current
    if (!container || !images.length) return

    const state = stateRef.current
    const loopWidth = images.length * cardStep

    const tick = () => {
      if (!reduceMotion && !state.isDragging && Math.abs(state.velocity) > MIN_MOMENTUM) {
        state.target += state.velocity
        state.velocity *= MOMENTUM_FRICTION
      } else if (!state.isDragging) {
        state.velocity = 0
      }

      const lerpFactor = reduceMotion
        ? REDUCED_MOTION_LERP_FACTOR
        : state.isDragging
          ? DRAG_LERP_FACTOR
          : LERP_FACTOR

      state.current = lerp(state.current, state.target, lerpFactor)

      if (Math.abs(state.current - state.target) < 0.01) {
        const shift = Math.round(state.current / loopWidth) * loopWidth
        state.current -= shift
        state.target -= shift
      }

      positionCards(state.current)

      if (images.length) {
        const normalizedOffset = ((state.current % loopWidth) + loopWidth) % loopWidth
        const nextIndex = Math.floor(normalizedOffset / cardStep) % baseCount

        if (nextIndex !== announcedIndexRef.current) {
          announcedIndexRef.current = nextIndex
          setActiveIndex(nextIndex)
        }
      }

      state.raf = requestAnimationFrame(tick)
    }

    // Scoped to the slider container so scrolling Hero/About never spins the slider,
    // and passive so vertical page scrolling remains smooth and never traps the user.
    const onWheel = (event: WheelEvent) => {
      const axisDelta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
      state.target -= axisDelta * SCROLL_PER_PX
    }

    const beginDrag = (clientX: number, clientY: number) => {
      state.isDragging = true
      state.didDrag = false
      state.dragStartX = clientX
      state.dragStartY = clientY
      state.lastX = clientX
      state.lastY = clientY
      state.velocity = 0
      state.isTouchHorizontal = null
    }

    const onMouseDown = (event: MouseEvent) => {
      if (event.button !== 0) return
      const target = event.target as HTMLElement | null
      if (target?.closest('[data-slider-control]')) return
      beginDrag(event.clientX, event.clientY)
      setIsDraggingUI(true)
    }

    const onMouseMove = (event: MouseEvent) => {
      if (!state.isDragging) return
      const deltaX = event.clientX - state.lastX
      const deltaY = event.clientY - state.lastY

      if (
        !state.didDrag &&
        Math.hypot(event.clientX - state.dragStartX, event.clientY - state.dragStartY) >
          DRAG_CLICK_THRESHOLD
      ) {
        state.didDrag = true
      }

      const rawDelta = Math.abs(deltaX) >= Math.abs(deltaY) ? -deltaX : -deltaY
      state.target += rawDelta
      state.velocity = lerp(state.velocity, rawDelta, 0.5)
      state.lastX = event.clientX
      state.lastY = event.clientY
    }

    const endDrag = () => {
      if (!state.isDragging) return
      state.isDragging = false
      state.isTouchHorizontal = null
      setIsDraggingUI(false)
    }

    const onTouchStart = (event: TouchEvent) => {
      if (!event.touches[0]) return
      const target = event.target as HTMLElement | null
      if (target?.closest('[data-slider-control]')) return
      beginDrag(event.touches[0].clientX, event.touches[0].clientY)
    }

    const onTouchMove = (event: TouchEvent) => {
      if (!state.isDragging || !event.touches[0]) return
      const clientX = event.touches[0].clientX
      const clientY = event.touches[0].clientY
      const totalDx = Math.abs(clientX - state.dragStartX)
      const totalDy = Math.abs(clientY - state.dragStartY)

      // Lock intent on first movement: horizontal swipes drive the slider; vertical swipes scroll the page.
      if (state.isTouchHorizontal === null && (totalDx > 6 || totalDy > 6)) {
        state.isTouchHorizontal = totalDx >= totalDy
      }

      if (!state.isTouchHorizontal) return

      if (!state.didDrag && totalDx > DRAG_CLICK_THRESHOLD) {
        state.didDrag = true
      }

      const deltaX = clientX - state.lastX
      const delta = deltaX
      state.target += delta
      state.velocity = lerp(state.velocity, delta, 0.5)
      state.lastX = clientX
      state.lastY = clientY
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        stepSlider(isRtl ? -1 : 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        stepSlider(isRtl ? 1 : -1)
      }
    }

    container.addEventListener('wheel', onWheel, { passive: true })
    container.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', endDrag)
    container.addEventListener('touchstart', onTouchStart, { passive: true })
    container.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', endDrag)
    window.addEventListener('touchcancel', endDrag)
    container.addEventListener('keydown', onKeyDown)

    state.raf = requestAnimationFrame(tick)

    return () => {
      if (state.raf !== null) cancelAnimationFrame(state.raf)
      container.removeEventListener('wheel', onWheel)
      container.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', endDrag)
      container.removeEventListener('touchstart', onTouchStart)
      container.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', endDrag)
      window.removeEventListener('touchcancel', endDrag)
      container.removeEventListener('keydown', onKeyDown)
    }
  }, [baseCount, cardStep, images, isRtl, positionCards, reduceMotion, stepSlider])

  // GSAP SplitText (EN) / Masked Line Cut Reveal (AR-safe) + Scale on Hover
  useEffect(() => {
    if (!images.length) return

    const cleanups: (() => void)[] = []

    cardRefs.current.forEach((card, index) => {
      const textElement = textRefs.current[index]
      const imageWrap = imageWrapRefs.current[index]
      if (!card || !textElement || !imageWrap) return

      const numberElement = textElement.querySelector('[data-number]')
      const titleElement = textElement.querySelector('[data-title]')
      const descElement = textElement.querySelector('[data-desc]')
      if (!numberElement || !titleElement || !descElement) return

      let splitInstance: SplitText | null = null
      let animatedLines: Element[] = [numberElement, titleElement, descElement]

      // SplitText line masks work great on Latin text; for Arabic RTL we animate the
      // already-masked line elements directly so connected Arabic ligatures never break.
      if (!isRtl) {
        try {
          splitInstance = SplitText.create([numberElement, titleElement, descElement], {
            type: 'lines',
            mask: 'lines',
          })
          if (splitInstance.lines.length) {
            animatedLines = splitInstance.lines
          }
        } catch {
          splitInstance = null
        }
      }

      gsap.set(animatedLines, { yPercent: 105 })
      gsap.set(textElement, { autoAlpha: 0 })

      const imageElement = imageWrap.querySelector('img')
      if (imageElement) {
        gsap.set(imageElement, { opacity: 1 })
      }

      const onEnter = () => {
        if (textOnHover) {
          if (reduceMotion) {
            gsap.killTweensOf([textElement, animatedLines])
            gsap.set(animatedLines, { yPercent: 0 })
            gsap.to(textElement, {
              autoAlpha: 1,
              duration: REDUCED_MOTION_FADE_DURATION,
              ease: 'power2.out',
            })
          } else {
            gsap.killTweensOf([textElement, animatedLines])
            gsap
              .timeline()
              .set(textElement, { autoAlpha: 1 })
              .to(animatedLines, {
                yPercent: 0,
                duration: 0.55,
                stagger: 0.05,
                ease: 'power3.out',
              })
          }
        }

        if (!imageElement || !scaleOnHover || reduceMotion) return
        gsap.to(imageElement, {
          scale: 1.05,
          duration: 0.6,
          ease: 'power2.out',
        })
      }

      const onLeave = () => {
        if (textOnHover) {
          if (reduceMotion) {
            gsap.killTweensOf([textElement, animatedLines])
            gsap.to(textElement, {
              autoAlpha: 0,
              duration: REDUCED_MOTION_FADE_DURATION,
              ease: 'power2.out',
              onComplete: () => {
                gsap.set(animatedLines, { yPercent: 105 })
              },
            })
          } else {
            gsap.killTweensOf([textElement, animatedLines])
            gsap.to(animatedLines, {
              yPercent: 105,
              duration: 0.28,
              stagger: 0.03,
              ease: 'power2.in',
              onComplete: () => {
                gsap.set(textElement, { autoAlpha: 0 })
              },
            })
          }
        } else {
          gsap.killTweensOf([textElement, animatedLines])
          gsap.set(textElement, { autoAlpha: 0 })
          gsap.set(animatedLines, { yPercent: 105 })
        }

        if (!imageElement || !scaleOnHover) return
        gsap.to(imageElement, {
          scale: 1,
          duration: 0.6,
          ease: 'power2.out',
        })
      }

      imageWrap.addEventListener('mouseenter', onEnter)
      imageWrap.addEventListener('mouseleave', onLeave)
      imageWrap.addEventListener('focusin', onEnter)
      imageWrap.addEventListener('focusout', onLeave)

      cleanups.push(() => {
        imageWrap.removeEventListener('mouseenter', onEnter)
        imageWrap.removeEventListener('mouseleave', onLeave)
        imageWrap.removeEventListener('focusin', onEnter)
        imageWrap.removeEventListener('focusout', onLeave)
        splitInstance?.revert()
      })
    })

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [images, isRtl, reduceMotion, scaleOnHover, textOnHover])

  const activeItem = sliderData[activeIndex]
  const slideAnnouncement = sliderData.length
    ? activeItem?.title
      ? isRtl
        ? `${activeItem.title}، مشروع ${activeIndex + 1} من ${sliderData.length}`
        : `${activeItem.title}, project ${activeIndex + 1} of ${sliderData.length}`
      : `${activeIndex + 1} / ${sliderData.length}`
    : ''

  const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (stateRef.current.didDrag) {
      e.preventDefault()
      stateRef.current.didDrag = false
    }
  }

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={isRtl ? 'معرض المشاريع التفاعلي' : 'Interactive Projects Gallery'}
      className={cn(
        'relative w-full overflow-hidden bg-[#0B0D0C] select-none focus:outline-none',
        isDraggingUI ? 'cursor-grabbing' : 'cursor-grab',
        className,
      )}
      style={{ height: '100svh', minHeight: '640px', maxHeight: '980px', touchAction: 'pan-y' }}
    >
      {/* Subtle Studio Green monochrome gallery glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 z-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(22,156,75,0.42) 0%, rgba(11,13,12,0) 72%)',
        }}
      />

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {slideAnnouncement}
      </div>

      {/* Top Header + Navigation Controls */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto flex w-full max-w-7xl items-start justify-between gap-4 px-5 pt-8 sm:px-8 sm:pt-10">
        {headerContent ? (
          <div className="pointer-events-auto">{headerContent}</div>
        ) : title ? (
          <div className="mx-auto text-center">
            <h2 className="text-4xl font-bold text-white max-md:text-2xl">{title}</h2>
            {subheading ? (
              <p className="mt-2 text-sm tracking-[0.08em] text-white/65 max-md:text-xs">
                {subheading}
              </p>
            ) : null}
          </div>
        ) : (
          <div />
        )}

        {/* Accessible Prev / Counter / Next Controls */}
        <div
          data-slider-control
          className="pointer-events-auto flex shrink-0 items-center gap-2 sm:gap-3"
        >
          <span
            dir="ltr"
            className="hidden rounded-full border border-white/12 bg-white/5 px-3.5 py-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-white/80 backdrop-blur-md sm:inline-flex"
          >
            <span className="text-[#22C55E]">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="mx-1.5 text-white/30">/</span>
            <span>{String(sliderData.length).padStart(2, '0')}</span>
          </span>

          <button
            type="button"
            onClick={() => stepSlider(isRtl ? 1 : -1)}
            aria-label={isRtl ? 'المشروع السابق' : 'Previous project'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-md transition-colors duration-200 hover:border-[#22C55E] hover:bg-[#169C4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
          >
            {isRtl ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => stepSlider(isRtl ? -1 : 1)}
            aria-label={isRtl ? 'المشروع التالي' : 'Next project'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-md transition-colors duration-200 hover:border-[#22C55E] hover:bg-[#169C4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
          >
            {isRtl ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Continuous Zoom Strip (dir="ltr" preserves coordinate math in Arabic RTL) */}
      <div ref={stripRef} dir="ltr" className="absolute inset-0 z-10">
        {images.map((item, index) => {
          const canUseViewTransition = Boolean(item.slug) && !item.isClone

          const imageNode = (
            <img
              src={item.src}
              alt={item.title}
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-0"
              style={{
                transform: 'none',
                objectPosition: 'center bottom',
                transition: 'none',
                willChange: 'transform',
              }}
            />
          )

          const cardInner = (
            <div
              ref={(element) => {
                imageWrapRefs.current[index] = element
              }}
              className="group relative overflow-hidden border-t border-l border-white/10 bg-[#141715]"
              style={{
                width: cardWidthMin,
                height: cardHeightMax,
                willChange: 'width, height',
              }}
            >
              {canUseViewTransition ? (
                <ViewTransition
                  name={`project-cover-${item.slug}`}
                  share="morph"
                  default="none"
                >
                  <div className="relative h-full w-full overflow-hidden">{imageNode}</div>
                </ViewTransition>
              ) : (
                imageNode
              )}

              {/* Subtle bottom vignette & Studio Green hover hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D0C]/55 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#22C55E] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Subtle View Pill on hover when item links to a project */}
              {item.href ? (
                <span
                  dir={isRtl ? 'rtl' : 'ltr'}
                  className="pointer-events-none absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0D0C]/80 px-3.5 py-1.5 text-[11px] font-semibold text-white opacity-0 backdrop-blur-md transition-all duration-300 translate-y-2 group-hover:translate-y-0 group-hover:border-[#22C55E]/60 group-hover:opacity-100"
                >
                  <span>{viewLabel ?? (isRtl ? 'عرض المشروع' : 'View project')}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#22C55E] rtl:-scale-x-100" />
                </span>
              ) : null}
            </div>
          )

          return (
            <div
              key={`${item.slug ?? item.number}-${index}`}
              ref={(element) => {
                cardRefs.current[index] = element
              }}
              className="absolute top-0 left-0"
              style={{ willChange: 'transform' }}
            >
              {/* Floating Metadata Header Revealed Above Card on Hover */}
              <div
                ref={(element) => {
                  textRefs.current[index] = element
                }}
                dir={isRtl ? 'rtl' : 'ltr'}
                className={cn(
                  'pointer-events-none absolute z-10 flex w-full flex-col gap-1',
                  isRtl ? 'text-right' : 'text-left',
                )}
                style={{
                  bottom: 'calc(100% + 12px)',
                  left: 0,
                  padding: '0 6px 4px',
                  visibility: 'hidden',
                }}
              >
                <div className="overflow-hidden">
                  <p
                    data-number
                    className={cn(
                      'select-none text-[11px] font-bold leading-none text-[#22C55E]',
                      isRtl
                        ? 'font-[family-name:var(--font-arabic-sans)] tracking-normal'
                        : 'font-[family-name:var(--font-mono)] uppercase tracking-[0.18em]',
                    )}
                  >
                    {item.number}
                    {item.category ? ` · ${item.category}` : ''}
                    {item.year ? ` · ${item.year}` : ''}
                  </p>
                </div>

                <div className="overflow-hidden">
                  {canUseViewTransition ? (
                    <ViewTransition
                      name={`project-title-${item.slug}`}
                      share="morph"
                      default="none"
                    >
                      <p
                        data-title
                        className={cn(
                          'select-none text-sm font-extrabold leading-[1.2] text-white sm:text-base',
                          isRtl
                            ? 'font-[family-name:var(--font-arabic-sans)] tracking-normal'
                            : 'font-[family-name:var(--font-display)] uppercase tracking-[0.06em]',
                        )}
                      >
                        {item.title}
                      </p>
                    </ViewTransition>
                  ) : (
                    <p
                      data-title
                      className={cn(
                        'select-none text-sm font-extrabold leading-[1.2] text-white sm:text-base',
                        isRtl
                          ? 'font-[family-name:var(--font-arabic-sans)] tracking-normal'
                          : 'font-[family-name:var(--font-display)] uppercase tracking-[0.06em]',
                      )}
                    >
                      {item.title}
                    </p>
                  )}
                </div>

                <div className="overflow-hidden">
                  <p
                    data-desc
                    className={cn(
                      'line-clamp-2 select-none text-[11px] font-normal leading-snug text-white/65',
                      isRtl
                        ? 'font-[family-name:var(--font-arabic-sans)] tracking-normal'
                        : 'tracking-[0.03em]',
                    )}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>

              {item.href ? (
                <Link
                  href={item.href}
                  transitionTypes={['nav-forward']}
                  draggable={false}
                  onClick={handleCardClick}
                  aria-label={item.title}
                  className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
                >
                  {cardInner}
                </Link>
              ) : (
                cardInner
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

const ZoomSlider = ({
  scaleOnHover = true,
  textOnHover = true,
  size = 1,
  easeScrollPercentage = 100,
}: {
  scaleOnHover?: boolean
  textOnHover?: boolean
  size?: number
  easeScrollPercentage?: number
} = {}) => (
  <ZoomSliderComp
    title="Zoom Slider"
    subheading="Scroll or drag to explore"
    sliderData={DEFAULT_SLIDER_DATA}
    scaleOnHover={scaleOnHover}
    textOnHover={textOnHover}
    size={size}
    easeScrollPercentage={easeScrollPercentage}
  />
)

export default ZoomSlider
