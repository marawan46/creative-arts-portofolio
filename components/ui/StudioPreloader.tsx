'use client'

import React, { useEffect, useState } from 'react'

export const STUDIO_READY_EVENT = 'studio:ready'
export const STUDIO_SESSION_KEY = 'marawan-studio-loaded'

declare global {
  interface Window {
    __STUDIO_READY__?: boolean
  }
}

export function isStudioReady(): boolean {
  if (typeof window === 'undefined') return false
  if (window.__STUDIO_READY__) return true
  try {
    return window.sessionStorage.getItem(STUDIO_SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function preloadImage(url: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => (img.decode ? img.decode().catch(() => {}).finally(resolve) : resolve())
    img.onerror = () => resolve()
    img.src = url
  })
}

/**
 * Lightweight fullscreen loading screen using the 21st.dev minimal SVG Spinner.
 * Waits for fonts + critical Hero assets once per session, then fades out and
 * signals `studio:ready` so Hero animations launch in view.
 */
export function StudioPreloader({ assetUrls }: { assetUrls: string[] }) {
  const [phase, setPhase] = useState<'loading' | 'fading' | 'done'>('loading')

  useEffect(() => {
    const notifyReady = () => {
      window.__STUDIO_READY__ = true
      try {
        window.sessionStorage.setItem(STUDIO_SESSION_KEY, '1')
      } catch {}
      window.dispatchEvent(new CustomEvent(STUDIO_READY_EVENT))
    }

    if (isStudioReady() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      notifyReady()
      setPhase('done')
      return
    }

    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    let finished = false
    let unmountTimer: number | undefined

    const finish = () => {
      if (finished) return
      finished = true
      document.documentElement.style.overflow = prevOverflow
      notifyReady()
      setPhase('fading')
      unmountTimer = window.setTimeout(() => setPhase('done'), 320)
    }

    const urls = Array.from(new Set(assetUrls.filter(Boolean)))
    const fontsReady = document.fonts?.ready.catch(() => {}) ?? Promise.resolve()
    Promise.allSettled([fontsReady, ...urls.map(preloadImage)]).finally(finish)

    const safetyTimer = window.setTimeout(finish, 3500)

    return () => {
      finished = true
      window.clearTimeout(safetyTimer)
      window.clearTimeout(unmountTimer)
      document.documentElement.style.overflow = prevOverflow
    }
  }, [assetUrls])

  if (phase === 'done') return null

  const size = 44
  const stroke = 3.5
  const r = (size - stroke) / 2

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#0B0D0C] transition-opacity duration-300 ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* 21st.dev Minimal Spinner (beui.dev/components/motion/loader #18973) */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="animate-spin text-[#22C55E]"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.2}
          strokeWidth={stroke}
        />
        <path
          d={`M ${size / 2} ${size / 2 - r} A ${r} ${r} 0 0 1 ${size / 2 + r} ${size / 2}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
