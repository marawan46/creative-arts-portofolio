'use client'

import React, { useEffect, useRef, useState } from 'react'

export interface BrushRevealCanvasProps {
  /** Base portrait (transparent PNG) visible by default */
  baseSrc: string
  /** Hidden portrait (transparent PNG) painted into view by cursor brush strokes */
  revealSrc: string
  /** Lock Layer 2 fully painted in (accessible toggle) */
  forceReveal?: boolean
  /** Incremented to trigger a sweeping painterly brush slash */
  slashTrigger?: number
  /** Reports whether brush strokes are currently revealing Layer 2 */
  onActivityChange?: (active: boolean) => void
  className?: string
}

interface BrushDab {
  x: number
  y: number
  angle: number
  width: number
  length: number
  born: number
  holdMs: number
  fadeMs: number
  variant: number
}

const HOLD_MS = 900 // Exact 0.9s solid reveal time
const FADE_MS = 1750 // Slow, silky fade back to Layer 1
const ENTRY_MS = 75
const MASK_SCALE = 0.6 // Half-res mask buffer cuts pixel fill-rate 4x while keeping soft painterly edges
const MAX_DABS = 85

/**
 * Pre-renders 4 organic multi-bristle flat-paintbrush tip sprites ONCE at startup.
 * Drawing a pre-baked sprite via drawImage() is ~25x faster than drawing 11 ellipses per dab per frame!
 */
function createBrushSprites(): HTMLCanvasElement[] {
  const sprites: HTMLCanvasElement[] = []
  const sw = 128
  const sh = 200

  for (let v = 0; v < 4; v++) {
    const c = document.createElement('canvas')
    c.width = sw
    c.height = sh
    const g = c.getContext('2d')!
    const cx = sw * 0.5
    const cy = sh * 0.5

    // Soft elongated flat-brush core (never a circle)
    g.fillStyle = 'rgba(255,255,255,0.68)'
    g.beginPath()
    g.ellipse(cx, cy, sw * 0.34, sh * 0.36, 0, 0, Math.PI * 2)
    g.fill()

    // 13 distinct individual bristle streaks spread across the flat brush height
    const bristleCount = 13
    for (let i = 0; i < bristleCount; i++) {
      const t = (i / (bristleCount - 1)) * 2 - 1 // -1..1 across brush width
      const seed = (v + 1) * 19.7 + i * 7.31
      const rand1 = Math.abs(Math.sin(seed * 12.9898))
      const rand2 = Math.abs(Math.cos(seed * 78.233))
      const edgeFalloff = 1 - Math.abs(t) * 0.25

      const by = cy + t * (sh * 0.42) + (rand1 - 0.5) * 8
      const bx = cx + (rand2 - 0.5) * 18
      const rx = sw * (0.28 + rand1 * 0.18) * edgeFalloff
      const ry = Math.max(3, (6.5 + rand2 * 5.5) * edgeFalloff)
      const alpha = (0.62 + rand1 * 0.38) * edgeFalloff

      g.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`
      g.beginPath()
      g.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2)
      g.fill()
    }

    sprites.push(c)
  }

  return sprites
}

function getBottomContainRect(canvasW: number, canvasH: number, srcW: number, srcH: number) {
  if (srcW <= 0 || srcH <= 0) return { x: 0, y: 0, w: canvasW, h: canvasH }
  const scale = Math.min(canvasW / srcW, canvasH / srcH)
  const w = srcW * scale
  const h = srcH * scale
  const x = (canvasW - w) * 0.5
  const y = canvasH - h // Fixed flush at bottom edge
  return { x, y, w, h }
}

/**
 * Computes a safe crop box that trims excess transparent outer margin on square 2048x2048 cutouts
 * while keeping the bottom edge pinned at 100% (so the character renders ~22% larger cleanly).
 */
function getSafePortraitCrop(img: HTMLImageElement) {
  const iw = img.naturalWidth
  const ih = img.naturalHeight
  const aspect = iw / Math.max(1, ih)
  if (aspect > 0.9 && aspect < 1.15) {
    const sx = Math.round(iw * 0.09)
    const sy = Math.round(ih * 0.07)
    const sw = Math.round(iw * 0.8)
    const sh = ih - sy
    return { sx, sy, sw, sh }
  }
  return { sx: 0, sy: 0, sw: iw, sh: ih }
}

/**
 * High-performance frameless transparent PNG directional paintbrush reveal:
 * - Pre-scaled offscreen image caches (no per-frame 1520px image downscaling)
 * - Pre-baked bristle brush sprites (1 drawImage per dab instead of 11+ paths)
 * - Half-res mask buffer + demand-driven RAF loop (0% CPU when idle)
 * - Big bold artist brush (~185px wide), 0.9s reveal hold, slow silky fade-out
 */
export function BrushRevealCanvas({
  baseSrc,
  revealSrc,
  forceReveal = false,
  slashTrigger = 0,
  onActivityChange,
  className = '',
}: BrushRevealCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [reducedMotion, setReducedMotion] = useState(false)

  const forceRevealRef = useRef(forceReveal)
  const globalRevealRef = useRef(0)
  const dabsRef = useRef<BrushDab[]>([])
  const lastPosRef = useRef<{ x: number; y: number } | null>(null)
  const headingRef = useRef(-0.45)
  const activeStateRef = useRef(false)
  const onActivityRef = useRef(onActivityChange)
  const sizeRef = useRef({ w: 0, h: 0 })
  const startLoopRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    forceRevealRef.current = forceReveal
    startLoopRef.current?.()
  }, [forceReveal])

  useEffect(() => {
    onActivityRef.current = onActivityChange
  }, [onActivityChange])

  const paintSweepSlash = (
    startX: number,
    startY: number,
    endX: number,
    endY: number,
    widthScale = 1,
  ) => {
    const now = performance.now()
    const dx = endX - startX
    const dy = endY - startY
    const dist = Math.hypot(dx, dy)
    const angle = Math.atan2(dy, dx)
    const steps = Math.max(8, Math.ceil(dist / 22))

    for (let i = 0; i <= steps; i++) {
      const p = i / steps
      const pressure = Math.sin(p * Math.PI)
      const curveOffset = Math.sin(p * Math.PI) * 18
      const px = startX + dx * p - Math.sin(angle) * curveOffset
      const py = startY + dy * p + Math.cos(angle) * curveOffset

      if (dabsRef.current.length >= MAX_DABS) dabsRef.current.shift()
      dabsRef.current.push({
        x: px,
        y: py,
        angle,
        width: (110 + pressure * 105) * widthScale,
        length: (62 + pressure * 36) * widthScale,
        born: now + i * 12,
        holdMs: HOLD_MS,
        fadeMs: FADE_MS,
        variant: i % 4,
      })
    }
    startLoopRef.current?.()
  }

  useEffect(() => {
    if (slashTrigger <= 0) return
    const { w, h } = sizeRef.current
    if (w <= 0 || h <= 0) return
    paintSweepSlash(w * 0.14, h * 0.68, w * 0.86, h * 0.24, 1.05)
    const t = window.setTimeout(() => {
      paintSweepSlash(w * 0.2, h * 0.82, w * 0.84, h * 0.48, 0.95)
    }, 100)
    return () => window.clearTimeout(t)
  }, [slashTrigger])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onMq)
    return () => mq.removeEventListener('change', onMq)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const brushSprites = createBrushSprites()

    // Cached pre-scaled PNG canvases (rebuilt ONLY on image load or container resize)
    const baseCache = document.createElement('canvas')
    const baseCacheCtx = baseCache.getContext('2d')!
    const revealCache = document.createElement('canvas')
    const revealCacheCtx = revealCache.getContext('2d')!

    // Half-resolution brush mask canvas + working composite buffer
    const maskCanvas = document.createElement('canvas')
    const maskCtx = maskCanvas.getContext('2d')!
    const revealWork = document.createElement('canvas')
    const revealWorkCtx = revealWork.getContext('2d')!

    let baseImg: HTMLImageElement | null = null
    let revealImg: HTMLImageElement | null = null
    let destroyed = false
    let running = false
    let rafId = 0
    let renderDpr = 1

    const rebuildImageCaches = () => {
      const { w, h } = sizeRef.current
      if (w <= 0 || h <= 0) return
      const pw = Math.round(w * renderDpr)
      const ph = Math.round(h * renderDpr)

      baseCache.width = pw
      baseCache.height = ph
      baseCacheCtx.setTransform(renderDpr, 0, 0, renderDpr, 0, 0)
      baseCacheCtx.clearRect(0, 0, w, h)
      if (baseImg) {
        const crop = getSafePortraitCrop(baseImg)
        const r = getBottomContainRect(w, h, crop.sw, crop.sh)
        baseCacheCtx.drawImage(baseImg, crop.sx, crop.sy, crop.sw, crop.sh, r.x, r.y, r.w, r.h)
      }

      revealCache.width = pw
      revealCache.height = ph
      revealCacheCtx.setTransform(renderDpr, 0, 0, renderDpr, 0, 0)
      revealCacheCtx.clearRect(0, 0, w, h)
      if (revealImg) {
        const crop = getSafePortraitCrop(revealImg)
        const r = getBottomContainRect(w, h, crop.sw, crop.sh)
        revealCacheCtx.drawImage(revealImg, crop.sx, crop.sy, crop.sw, crop.sh, r.x, r.y, r.w, r.h)
      }
    }

    const drawStaticOrActive = (now: number): boolean => {
      const { w, h } = sizeRef.current
      if (w <= 0 || h <= 0) return false

      const pw = canvas.width
      const ph = canvas.height

      const targetReveal = forceRevealRef.current ? 1 : 0
      const diff = targetReveal - globalRevealRef.current
      if (Math.abs(diff) < 0.004) {
        globalRevealRef.current = targetReveal
      } else {
        globalRevealRef.current += diff * 0.09
      }

      const dabs = dabsRef.current
      const mw = maskCanvas.width
      const mh = maskCanvas.height

      maskCtx.clearRect(0, 0, mw, mh)

      if (globalRevealRef.current > 0.005) {
        maskCtx.fillStyle = `rgba(255,255,255,${globalRevealRef.current.toFixed(3)})`
        maskCtx.fillRect(0, 0, mw, mh)
      }

      let hasLiveDabs = false
      for (let i = dabs.length - 1; i >= 0; i--) {
        const dab = dabs[i]
        const age = now - dab.born
        if (age < 0) {
          hasLiveDabs = true
          continue
        }
        const total = ENTRY_MS + dab.holdMs + dab.fadeMs
        if (age >= total) {
          dabs.splice(i, 1)
          continue
        }

        hasLiveDabs = true

        // Crisp 75ms entry -> full 0.9s solid hold -> slow smooth cubic fade-out
        let alpha = 1
        let sizeBoost = 1
        if (age < ENTRY_MS) {
          const p = age / ENTRY_MS
          alpha = p
          sizeBoost = 0.8 + p * 0.2
        } else if (age > ENTRY_MS + dab.holdMs) {
          const fadeP = (age - ENTRY_MS - dab.holdMs) / dab.fadeMs
          const easeOut = 1 - fadeP
          alpha = easeOut * easeOut // Slow, silky fade curve
          sizeBoost = 0.9 + easeOut * 0.1
        }

        const sprite = brushSprites[dab.variant]
        const drawL = dab.length * sizeBoost * MASK_SCALE
        const drawW = dab.width * sizeBoost * MASK_SCALE

        maskCtx.save()
        maskCtx.globalAlpha = alpha
        maskCtx.translate(dab.x * MASK_SCALE, dab.y * MASK_SCALE)
        maskCtx.rotate(dab.angle)
        maskCtx.drawImage(sprite, -drawL * 0.5, -drawW * 0.5, drawL, drawW)
        maskCtx.restore()
      }

      const isActive = hasLiveDabs || globalRevealRef.current > 0.01
      if (isActive !== activeStateRef.current) {
        activeStateRef.current = isActive
        onActivityRef.current?.(isActive)
      }

      // Composite pre-scaled canvases in native pixel space (zero DPR scaling overhead)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, pw, ph)

      if (baseImg && globalRevealRef.current < 0.995) {
        ctx.globalCompositeOperation = 'source-over'
        ctx.drawImage(baseCache, 0, 0)
        if (isActive) {
          ctx.globalCompositeOperation = 'destination-out'
          ctx.drawImage(maskCanvas, 0, 0, pw, ph)
        }
      }

      if (revealImg && isActive) {
        if (globalRevealRef.current >= 0.995 && !hasLiveDabs) {
          ctx.globalCompositeOperation = 'source-over'
          ctx.drawImage(revealCache, 0, 0)
        } else {
          revealWorkCtx.setTransform(1, 0, 0, 1, 0, 0)
          revealWorkCtx.globalCompositeOperation = 'source-over'
          revealWorkCtx.clearRect(0, 0, pw, ph)
          revealWorkCtx.drawImage(maskCanvas, 0, 0, pw, ph)
          revealWorkCtx.globalCompositeOperation = 'source-in'
          revealWorkCtx.drawImage(revealCache, 0, 0)

          ctx.globalCompositeOperation = 'source-over'
          ctx.drawImage(revealWork, 0, 0)
        }
      }

      ctx.globalCompositeOperation = 'source-over'

      // Continue RAF ONLY while dabs are alive or globalReveal is mid-transition
      return hasLiveDabs || Math.abs(targetReveal - globalRevealRef.current) > 0.004
    }

    const tick = (now: number) => {
      if (destroyed) return
      const keepGoing = drawStaticOrActive(now)
      if (keepGoing) {
        rafId = requestAnimationFrame(tick)
      } else {
        running = false
      }
    }

    const startLoop = () => {
      if (destroyed || running) return
      running = true
      rafId = requestAnimationFrame(tick)
    }

    startLoopRef.current = startLoop

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      // Cap DPR at 1.25 for crisp Retina visuals with ~2.5x lower GPU fill-rate than 2x
      renderDpr = Math.min(window.devicePixelRatio || 1, 1.25)
      const w = Math.max(1, Math.round(rect.width))
      const h = Math.max(1, Math.round(rect.height))
      sizeRef.current = { w, h }

      const pw = Math.round(w * renderDpr)
      const ph = Math.round(h * renderDpr)

      canvas.width = pw
      canvas.height = ph
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`

      revealWork.width = pw
      revealWork.height = ph

      maskCanvas.width = Math.max(1, Math.round(w * MASK_SCALE))
      maskCanvas.height = Math.max(1, Math.round(h * MASK_SCALE))

      rebuildImageCaches()
      drawStaticOrActive(performance.now())
    }

    const loadImg = (src: string, onDone: (img: HTMLImageElement) => void) => {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => {
        if (destroyed) return
        onDone(img)
        rebuildImageCaches()
        drawStaticOrActive(performance.now())
      }
      img.src = src
    }

    resize()
    loadImg(baseSrc, (img) => {
      baseImg = img
    })
    loadImg(revealSrc, (img) => {
      revealImg = img
    })

    const ro = new ResizeObserver(resize)
    if (canvas.parentElement) ro.observe(canvas.parentElement)

    const stampBrushDab = (x: number, y: number, angle: number, speed: number) => {
      const dabs = dabsRef.current
      if (dabs.length >= MAX_DABS) dabs.shift()

      // Bigger, bold artist brush (~165px–205px wide) with speed-sensitive taper
      const speedNorm = Math.min(1, speed / 45)
      const brushWidth = 198 - speedNorm * 36 + (Math.random() - 0.5) * 14
      const brushLength = 68 + speedNorm * 34

      dabs.push({
        x,
        y,
        angle,
        width: brushWidth,
        length: brushLength,
        born: performance.now(),
        holdMs: HOLD_MS,
        fadeMs: FADE_MS,
        variant: (dabs.length + Math.floor(Math.random() * 4)) % 4,
      })
    }

    const paintAlong = (x: number, y: number) => {
      const last = lastPosRef.current
      if (!last) {
        stampBrushDab(x, y, headingRef.current, 6)
      } else {
        const dx = x - last.x
        const dy = y - last.y
        const dist = Math.hypot(dx, dy)
        if (dist < 6) return

        const targetAngle = Math.atan2(dy, dx)
        let delta = targetAngle - headingRef.current
        while (delta > Math.PI) delta -= Math.PI * 2
        while (delta < -Math.PI) delta += Math.PI * 2
        headingRef.current += delta * 0.35

        // Generous 18px spacing fits the 190px brush seamlessly with minimal draw calls
        const steps = Math.min(8, Math.max(1, Math.ceil(dist / 18)))
        for (let i = 1; i <= steps; i++) {
          const p = i / steps
          stampBrushDab(last.x + dx * p, last.y + dy * p, headingRef.current, dist)
        }
      }
      lastPosRef.current = { x, y }
      startLoop()
    }

    const getLocalPos = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      return { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }

    const onPointerMove = (e: PointerEvent) => {
      const pos = getLocalPos(e)
      paintAlong(pos.x, pos.y)
    }

    const onPointerDown = (e: PointerEvent) => {
      const pos = getLocalPos(e)
      paintSweepSlash(pos.x - 105, pos.y + 52, pos.x + 105, pos.y - 52, 1.0)
    }

    const onPointerLeave = () => {
      lastPosRef.current = null
    }

    canvas.addEventListener('pointermove', onPointerMove, { passive: true })
    canvas.addEventListener('pointerdown', onPointerDown, { passive: true })
    canvas.addEventListener('pointerleave', onPointerLeave)

    // Welcome brush swipe after initial reveal
    const introTimer = window.setTimeout(() => {
      if (destroyed) return
      const { w, h } = sizeRef.current
      if (w > 0 && h > 0) {
        paintSweepSlash(w * 0.2, h * 0.62, w * 0.82, h * 0.32, 0.95)
      }
    }, 750)

    return () => {
      destroyed = true
      startLoopRef.current = null
      window.clearTimeout(introTimer)
      cancelAnimationFrame(rafId)
      ro.disconnect()
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [baseSrc, revealSrc, reducedMotion])

  if (reducedMotion) {
    return (
      <div className={`absolute inset-0 ${className}`} aria-hidden="true">
        <img src={baseSrc} alt="" className="h-full w-full object-contain object-bottom" />
        <img
          src={revealSrc}
          alt=""
          className="absolute inset-0 h-full w-full object-contain object-bottom transition-opacity duration-500"
          style={{ opacity: forceReveal ? 1 : 0 }}
        />
      </div>
    )
  }

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive portrait — paint with your cursor to reveal the second layer"
      className={`absolute inset-0 block h-full w-full cursor-crosshair ${className}`}
    />
  )
}
