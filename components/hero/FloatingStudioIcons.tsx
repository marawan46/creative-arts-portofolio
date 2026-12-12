'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { isStudioReady, STUDIO_READY_EVENT } from '@/components/ui/StudioPreloader'
import type { FloatingIconItem } from '@/lib/hero-defaults'

gsap.registerPlugin(MotionPathPlugin)

interface IconSlotMeta {
  sizeClass: string
  rotDeg: number
  hoverTiltDeg: number
  floatY: number
  floatDur: number
  pathEndDesktop: number
  pathEndMobile: number
}

// Curated motion slots along the sweeping halo arc (supports up to 7 icons from Payload CMS)
const SLOT_SLOTS: IconSlotMeta[] = [
  {
    sizeClass: 'w-14 h-14 sm:w-16 sm:h-16 lg:w-[74px] lg:h-[74px]',
    rotDeg: -10,
    hoverTiltDeg: 14,
    floatY: 7,
    floatDur: 3.3,
    pathEndDesktop: 1.0,
    pathEndMobile: 1.0,
  },
  {
    sizeClass: 'w-14 h-14 sm:w-16 sm:h-16 lg:w-[74px] lg:h-[74px]',
    rotDeg: -8,
    hoverTiltDeg: 12,
    floatY: -8,
    floatDur: 3.0,
    pathEndDesktop: 0.94,
    pathEndMobile: 0.92,
  },
  {
    sizeClass: 'w-14 h-14 sm:w-20 sm:h-20 lg:w-[88px] lg:h-[88px]',
    rotDeg: -14,
    hoverTiltDeg: 10,
    floatY: -9,
    floatDur: 2.8,
    pathEndDesktop: 0.91,
    pathEndMobile: 0.83,
  },
  {
    sizeClass: 'w-14 h-14 sm:w-14 sm:h-14 lg:w-[68px] lg:h-[68px]',
    rotDeg: 14,
    hoverTiltDeg: -10,
    floatY: -7,
    floatDur: 2.7,
    pathEndDesktop: 0.805,
    pathEndMobile: 0.74,
  },
  {
    sizeClass: 'w-14 h-14 sm:w-20 sm:h-20 lg:w-[88px] lg:h-[88px]',
    rotDeg: 11,
    hoverTiltDeg: -12,
    floatY: 8,
    floatDur: 3.4,
    pathEndDesktop: 0.74,
    pathEndMobile: 0.65,
  },
  {
    sizeClass: 'w-16 h-16 sm:w-[70px] sm:h-[70px] lg:w-[80px] lg:h-[80px]',
    rotDeg: 9,
    hoverTiltDeg: -11,
    floatY: 9,
    floatDur: 3.5,
    pathEndDesktop: 0.67,
    pathEndMobile: 0.56,
  },
  {
    sizeClass: 'w-16 h-16 sm:w-[70px] sm:h-[70px] lg:w-[78px] lg:h-[78px]',
    rotDeg: 8,
    hoverTiltDeg: -13,
    floatY: -8,
    floatDur: 3.1,
    pathEndDesktop: 0.605,
    pathEndMobile: 0.47,
  },
]

interface FloatingStudioIconsProps {
  icons: FloatingIconItem[]
  isRtl?: boolean
  className?: string
}

/**
 * Full-hero GSAP MotionPath icon choreography powered by Payload CMS icons:
 * - Automatically mirrors the entire sweeping flight ribbon horizontally in RTL (Arabic)!
 * - Passes BEHIND the portrait (zIndex: 8 < z-20), then promotes to zIndex: 25 once landed
 *   around the silhouette for GSAP hover scale + playful tilt.
 */
export function FloatingStudioIcons({
  icons,
  isRtl = false,
  className = '',
}: FloatingStudioIconsProps) {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const slotRefs = useRef<(HTMLDivElement | null)[]>([])
  const imgRefs = useRef<(HTMLImageElement | null)[]>([])
  const floatTweensRef = useRef<(gsap.core.Tween | null)[]>([])

  const activeIcons = icons.slice(0, SLOT_SLOTS.length)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let ctx: gsap.Context | null = null

    const buildAnimation = () => {
      floatTweensRef.current.forEach((tw) => tw?.kill())
      floatTweensRef.current = []
      ctx?.revert()

      const w = stage.clientWidth
      const h = stage.clientHeight
      if (w <= 0 || h <= 0) return

      const isDesktop = w >= 1024

      const rawDesktopPoints = [
        { x: -0.06 * w, y: 0.62 * h },
        { x: 0.14 * w, y: 0.78 * h },
        { x: 0.34 * w, y: 0.85 * h },
        { x: 0.44 * w, y: 0.62 * h },
        { x: 0.41 * w, y: 0.32 * h },
        { x: 0.27 * w, y: 0.17 * h },
        { x: 0.18 * w, y: 0.32 * h },
        { x: 0.28 * w, y: 0.65 * h },
        { x: 0.44 * w, y: 0.84 * h },
        { x: 0.64 * w, y: 0.89 * h },
        { x: 0.81 * w, y: 0.82 * h },
        { x: 0.9 * w, y: 0.64 * h },
        { x: 0.9 * w, y: 0.41 * h },
        { x: 0.83 * w, y: 0.23 * h },
        { x: 0.68 * w, y: 0.16 * h },
        { x: 0.54 * w, y: 0.26 * h },
        { x: 0.49 * w, y: 0.48 * h },
        { x: 0.5 * w, y: 0.72 * h },
      ]

      const rawMobilePoints = [
        { x: -0.1 * w, y: 0.76 * h },
        { x: 0.28 * w, y: 0.86 * h },
        { x: 0.62 * w, y: 0.86 * h },
        { x: 0.88 * w, y: 0.76 * h },
        { x: 0.89 * w, y: 0.6 * h },
        { x: 0.82 * w, y: 0.48 * h },
        { x: 0.52 * w, y: 0.44 * h },
        { x: 0.18 * w, y: 0.49 * h },
        { x: 0.11 * w, y: 0.62 * h },
        { x: 0.12 * w, y: 0.76 * h },
      ]

      const basePoints = isDesktop ? rawDesktopPoints : rawMobilePoints
      // Mirror horizontally in RTL so icons sweep from right -> loop around Arabic text -> pass behind left portrait!
      const pathPoints = isRtl ? basePoints.map((pt) => ({ x: w - pt.x, y: pt.y })) : basePoints

      ctx = gsap.context(() => {
        const slots = slotRefs.current.filter(Boolean) as HTMLDivElement[]
        const imgs = imgRefs.current.filter(Boolean) as HTMLImageElement[]
        if (!slots.length) return

        const tl = gsap.timeline({ delay: 0.2 })

        slots.forEach((slot, i) => {
          const cfg = SLOT_SLOTS[i]
          if (!cfg) return
          const img = imgs[i]
          const endProgress = isDesktop ? cfg.pathEndDesktop : cfg.pathEndMobile
          const rotSign = isRtl ? -1 : 1

          gsap.set(slot, {
            xPercent: -50,
            yPercent: -50,
            x: pathPoints[0].x,
            y: pathPoints[0].y,
            opacity: prefersReduced ? 1 : 0,
            scale: prefersReduced ? 1 : 0.68,
            zIndex: 8,
          })

          if (prefersReduced) {
            gsap.set(slot, {
              motionPath: {
                path: pathPoints,
                curviness: 1.35,
                start: endProgress,
                end: endProgress,
              },
              zIndex: 25,
            })
            if (img) gsap.set(img, { rotation: cfg.rotDeg * rotSign })
            return
          }

          const startDelay = i * 0.12
          const travelDuration = isDesktop
            ? 2.15 + (endProgress - 0.6) * 0.75
            : 1.55 + (endProgress - 0.45) * 0.6

          tl.to(
            slot,
            {
              opacity: 1,
              scale: 1,
              duration: 0.35,
              ease: 'power2.out',
            },
            startDelay,
          )

          tl.to(
            slot,
            {
              motionPath: {
                path: pathPoints,
                curviness: 1.35,
                start: 0,
                end: endProgress,
              },
              duration: travelDuration,
              ease: 'power2.inOut',
              onComplete: () => {
                gsap.set(slot, { zIndex: 25 })
                if (img) {
                  floatTweensRef.current[i] = gsap.to(img, {
                    y: cfg.floatY,
                    duration: cfg.floatDur,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                  })
                }
              },
            },
            startDelay,
          )

          if (img) {
            gsap.set(img, { rotation: -22 * rotSign })
            tl.to(
              img,
              {
                rotation: cfg.rotDeg * rotSign,
                duration: travelDuration,
                ease: 'power2.out',
              },
              startDelay,
            )
          }
        })
      }, stageRef)
    }

    let hasStarted = false
    const startWhenReady = () => {
      if (hasStarted) return
      hasStarted = true
      buildAnimation()
    }

    if (prefersReduced || isStudioReady()) {
      startWhenReady()
    } else {
      const slots = slotRefs.current.filter(Boolean) as HTMLDivElement[]
      gsap.set(slots, { opacity: 0 })
      window.addEventListener(STUDIO_READY_EVENT, startWhenReady, { once: true })
    }

    const fallbackTimer = window.setTimeout(startWhenReady, 4800)

    let resizeTimer: number | undefined
    const onResize = () => {
      if (!hasStarted) return
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        buildAnimation()
      }, 220)
    }
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener(STUDIO_READY_EVENT, startWhenReady)
      window.clearTimeout(fallbackTimer)
      window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      floatTweensRef.current.forEach((tw) => tw?.kill())
      floatTweensRef.current = []
      ctx?.revert()
    }
  }, [isRtl, activeIcons.length])

  const rotSign = isRtl ? -1 : 1

  const handleIconEnter = (index: number) => {
    const img = imgRefs.current[index]
    const cfg = SLOT_SLOTS[index]
    if (!img || !cfg) return
    floatTweensRef.current[index]?.pause()
    gsap.to(img, {
      scale: 1.24,
      rotation: cfg.hoverTiltDeg * rotSign,
      y: -8,
      duration: 0.36,
      ease: 'back.out(2.1)',
      overwrite: 'auto',
    })
  }

  const handleIconMove = (index: number, e: React.PointerEvent<HTMLDivElement>) => {
    const img = imgRefs.current[index]
    const cfg = SLOT_SLOTS[index]
    if (!img || !cfg) return
    const rect = e.currentTarget.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width - 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5
    gsap.to(img, {
      rotation: cfg.hoverTiltDeg * rotSign + relX * 14,
      x: relX * 7,
      y: -8 + relY * 5,
      duration: 0.24,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  const handleIconLeave = (index: number) => {
    const img = imgRefs.current[index]
    const cfg = SLOT_SLOTS[index]
    if (!img || !cfg) return
    gsap.to(img, {
      scale: 1,
      rotation: cfg.rotDeg * rotSign,
      x: 0,
      y: 0,
      duration: 0.45,
      ease: 'power3.out',
      overwrite: 'auto',
      onComplete: () => {
        floatTweensRef.current[index]?.resume()
      },
    })
  }

  return (
    <div
      ref={stageRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {activeIcons.map((icon, index) => {
        const cfg = SLOT_SLOTS[index]
        return (
          <div
            key={`${icon.src}-${index}`}
            ref={(el) => {
              slotRefs.current[index] = el
            }}
            onPointerEnter={() => handleIconEnter(index)}
            onPointerMove={(e) => handleIconMove(index, e)}
            onPointerLeave={() => handleIconLeave(index)}
            title={icon.label}
            className="pointer-events-auto absolute left-0 top-0 cursor-pointer will-change-transform"
          >
            <img
              ref={(el) => {
                imgRefs.current[index] = el
              }}
              src={icon.src}
              alt={icon.alt}
              loading="eager"
              draggable={false}
              className={`${cfg.sizeClass} select-none object-contain drop-shadow-[0_14px_22px_rgba(15,17,16,0.16)] transition-[filter] duration-300 hover:drop-shadow-[0_22px_28px_rgba(22,156,75,0.28)]`}
            />
          </div>
        )
      })}
    </div>
  )
}
