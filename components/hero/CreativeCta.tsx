'use client'

import React, { useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

interface CreativeCtaProps {
  primaryHref: string
  primaryLabel: string
  secondaryHref: string
  secondaryLabel: string
  isRtl?: boolean
}

/**
 * Bilingual LTR / RTL Creative Art & Design Studio CTA block — strict Monochrome + Studio Green (#169C4B):
 * 1. Primary Magnetic Split-Arrow Button with slot-rolling dual-label text + expanding green arrow capsule
 * 2. Secondary Editorial Ink-Sweep Link with green brush underline + traveling diagonal arrow
 */
export function CreativeCta({
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  isRtl = false,
}: CreativeCtaProps) {
  const magneticRef = useRef<HTMLAnchorElement | null>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = magneticRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width - 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5
    setOffset({ x: relX * 10, y: relY * 7 })
  }

  const handleMagneticLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <div className="flex flex-wrap items-center gap-5 sm:gap-7">
      {/* Primary Creative CTA: Split-Arrow Magnetic Pill + Rolling Text Echo */}
      <a
        ref={magneticRef}
        href={primaryHref}
        onMouseMove={handleMagneticMove}
        onMouseLeave={handleMagneticLeave}
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        }}
        className="group relative inline-flex min-h-[56px] items-center gap-5 rounded-full bg-[#0F100E] py-2 ps-7 pe-2 text-white shadow-[0_14px_34px_rgba(15,16,14,0.16)] transition-all duration-300 ease-out hover:shadow-[0_18px_40px_rgba(22,156,75,0.24)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#169C4B]"
      >
        {/* Slot-rolling dual label */}
        <span
          className={`relative block h-6 overflow-hidden text-[15px] font-semibold ${
            isRtl
              ? 'font-[family-name:var(--font-arabic-sans)] tracking-normal'
              : 'font-[family-name:var(--font-display)] tracking-tight'
          }`}
        >
          <span className="block leading-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
            {primaryLabel}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 block translate-y-full leading-6 text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
          >
            {primaryLabel}
          </span>
        </span>

        {/* Split-Arrow primary green capsule (mirrors automatically in RTL) */}
        <span className="relative flex h-10 w-12 items-center justify-center overflow-hidden rounded-full bg-[#169C4B] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-14 group-hover:bg-[#117A3B]">
          <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ltr:group-hover:translate-x-7 rtl:-scale-x-100 rtl:group-hover:-translate-x-7" />
          <ArrowRight
            aria-hidden="true"
            className="absolute h-[18px] w-[18px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ltr:-translate-x-7 ltr:group-hover:translate-x-0 rtl:-scale-x-100 rtl:translate-x-7 rtl:group-hover:translate-x-0"
          />
        </span>
      </a>

      {/* Secondary Creative CTA: Editorial Ink-Sweep Directional Link */}
      <a
        href={secondaryHref}
        className={`group relative inline-flex min-h-[48px] items-center gap-2.5 px-2 py-2 text-[15px] font-semibold text-[#0F100E] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#169C4B] ${
          isRtl
            ? 'font-[family-name:var(--font-arabic-sans)] tracking-normal'
            : 'font-[family-name:var(--font-display)] tracking-tight'
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-1.5 h-[7px] origin-left scale-x-[0.22] rounded-[45%_25%_55%_20%] bg-[#169C4B]/28 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-hover:bg-[#169C4B]/38 rtl:origin-right"
        />

        <span className="relative z-10">{secondaryLabel}</span>

        <span className="relative z-10 flex h-5 w-5 items-center justify-center overflow-hidden">
          <ArrowUpRight className="h-4 w-4 text-[#0F100E] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-5 ltr:group-hover:translate-x-5 rtl:-scale-x-100 rtl:group-hover:-translate-x-5" />
          <ArrowUpRight
            aria-hidden="true"
            className="absolute h-4 w-4 translate-y-5 text-[#169C4B] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 ltr:-translate-x-5 ltr:group-hover:translate-x-0 rtl:-scale-x-100 rtl:translate-x-5 rtl:group-hover:translate-x-0"
          />
        </span>
      </a>
    </div>
  )
}
