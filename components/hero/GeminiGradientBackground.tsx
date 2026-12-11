'use client'

import React from 'react'

/**
 * Gemini-app-inspired luminous moving aurora/mesh gradient background,
 * tuned strictly to Studio Green (#169C4B) + airy monochrome light washes.
 * 100% GPU-composited CSS animations so it runs at silky 60fps with zero CPU lag.
 */
export function GeminiGradientBackground({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#F5F7F5] ${className}`}
    >
      {/* Slowly shifting luminous base gradient sheen (Gemini atmospheric sweep) */}
      <div
        className="gemini-mesh-base absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(125deg, #f8faf8 0%, #e7f6ec 28%, #f4f6f5 54%, #dcf2e4 80%, #f8faf8 100%)',
        }}
      />

      {/* Primary fluid emerald aurora ribbon drifting smoothly across top-left / center */}
      <div
        className="gemini-orb-a absolute -left-[12%] -top-[18%] h-[68vh] w-[62vw] rounded-full opacity-75 blur-[95px]"
        style={{
          background:
            'radial-gradient(circle at 42% 45%, rgba(22, 156, 75, 0.34) 0%, rgba(52, 211, 153, 0.2) 45%, rgba(245, 247, 245, 0) 74%)',
        }}
      />

      {/* Luminous botanical-mint glow breathing organically behind the character on the right */}
      <div
        className="gemini-orb-b absolute -right-[8%] top-[8%] h-[78vh] w-[58vw] rounded-full opacity-85 blur-[105px]"
        style={{
          background:
            'radial-gradient(circle at 52% 48%, rgba(22, 156, 75, 0.38) 0%, rgba(110, 231, 183, 0.24) 44%, rgba(255, 255, 255, 0) 76%)',
        }}
      />

      {/* Bright pearl-white & soft emerald-mist floating cloud (creates Gemini's signature liquid light depth) */}
      <div
        className="gemini-orb-c absolute bottom-[-16%] left-[24%] h-[58vh] w-[54vw] rounded-full opacity-80 blur-[90px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.92) 0%, rgba(167, 243, 208, 0.32) 48%, rgba(22, 156, 75, 0.08) 76%)',
        }}
      />

      {/* Soft crisp bottom edge glow so hero blends naturally */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background:
            'linear-gradient(to top, rgba(245, 247, 245, 0.72) 0%, rgba(245, 247, 245, 0) 100%)',
        }}
      />
    </div>
  )
}
