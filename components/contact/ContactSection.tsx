'use client'

import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUp, Check, Mail, MessageCircle } from 'lucide-react'
import type { ContactContent, Locale, SocialLinkItem } from '@/lib/hero-defaults'

gsap.registerPlugin(ScrollTrigger)

interface ContactSectionProps {
  locale: Locale
  contact: ContactContent
  studioName?: string
  locationLabel?: string
  availabilityLabel?: string
}

function ContactSocialIcon({ id }: { id: SocialLinkItem['id'] | 'email' }) {
  switch (id) {
    case 'email':
      return <Mail className="h-6 w-6 stroke-[1.6]" />
    case 'whatsapp':
      return <MessageCircle className="h-6 w-6 stroke-[1.6]" />
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" />
          <path d="M8 11v5.5" />
          <circle cx="8" cy="7.8" r="0.8" fill="currentColor" stroke="none" />
          <path d="M12 16.5V11m0 2a2.5 2.5 0 0 1 5 0v3.5" />
        </svg>
      )
    case 'behance':
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path d="M3 7h5a2.3 2.3 0 0 1 0 4.6H3V7Zm0 4.6h5.6a2.5 2.5 0 0 1 0 5H3v-5Z" />
          <path d="M14.5 8h5" />
          <path d="M14 14h6.8a3.4 3.4 0 1 0-.9 2.4" />
        </svg>
      )
  }
}

/**
 * Clean, Centered Dark Obsidian Contact Section (#contact):
 * - Matches ProjectsSection's `#0B0D0C` background with a top hairline & soft dome spotlight glow.
 * - Left: Simple dark form card with the signature two-font "let's design your space" headline.
 * - Right: CMS-editable intro, 2x2 direct contact & social links grid, and borderless
 *   white-and-green inverted architectural interior PNG floating directly on the dark canvas.
 */
export function ContactSection({
  locale,
  contact,
  studioName,
}: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const isRtl = locale === 'ar'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const resolvedStudioName = studioName?.trim() || (isRtl ? 'مروان البحيري' : 'Marawan Elbehery')
  const visibleSocials = contact.socials.slice(0, 3)

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const cutLines = root.querySelectorAll('[data-contact-cut]')
      if (cutLines.length) {
        gsap.fromTo(
          cutLines,
          { yPercent: 115, opacity: 0.001 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: root,
              start: 'top 80%',
              once: true,
            },
          },
        )
      }

      const archImg = root.querySelector('[data-contact-arch]')
      if (archImg) {
        gsap.fromTo(
          archImg,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 0.9,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: archImg,
              start: 'top 88%',
              once: true,
            },
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [locale])

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMsg(null)
    setSubmitting(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      })

      const data = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            (isRtl
              ? 'يرجى التأكد من ملء الاسم والبريد الإلكتروني والرسالة.'
              : 'Please enter your name, a valid email, and a short message.'),
        )
        return
      }

      setSubmitted(true)
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
    } catch {
      setErrorMsg(
        isRtl
          ? 'حدث خطأ أثناء الإرسال. يمكنك مراسلتي عبر البريد مباشرة.'
          : 'Could not send right now. Please try reaching out via email.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label={isRtl ? 'تواصل معي' : 'Contact'}
      className="relative w-full overflow-hidden bg-[#0B0D0C] text-white"
    >
      {/* Top Hairline Border Gradient + Soft Centered Dome Spotlight (matching reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[260px] w-[min(92vw,760px)] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(255, 255, 255, 0.14) 0%, rgba(34, 197, 94, 0.07) 40%, rgba(11, 13, 12, 0) 76%)',
        }}
      />

      {/* Centered Clean 2-Column Container */}
      <div className="relative z-10 mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN: Simple Dark Contact Form Card */}
          <div className="rounded-2xl border border-white/10 bg-[#121513] p-7 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-9 lg:col-span-6">
            <p
              className={`text-xs font-semibold uppercase text-white/50 ${
                isRtl
                  ? 'font-[family-name:var(--font-arabic-sans)] text-sm tracking-normal'
                  : 'font-[family-name:var(--font-mono)] tracking-[0.16em]'
              }`}
            >
              {isRtl ? 'تواصل معي' : 'Contact'}
            </p>

            {/* Kept Two-Font Headline: "let's design your space" */}
            <h2 className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="cut-mask py-0.5">
                <span
                  data-contact-cut
                  className={`block font-extrabold text-white ${
                    isRtl
                      ? 'font-[family-name:var(--font-arabic-sans)] text-3xl leading-[1.2] tracking-normal sm:text-4xl'
                      : 'font-[family-name:var(--font-display)] text-3xl lowercase leading-[1.06] tracking-[-0.04em] sm:text-4xl'
                  }`}
                >
                  {contact.headingLine1}
                </span>
              </span>
              <span className="cut-mask py-0.5 pe-2">
                <span
                  data-contact-cut
                  className={`block font-bold text-[#22C55E] ${
                    isRtl
                      ? 'font-[family-name:var(--font-arabic-script)] text-3xl leading-[1.4] tracking-normal sm:text-4xl'
                      : 'font-[family-name:var(--font-script)] text-3xl lowercase leading-[1.08] sm:text-[2.6rem]'
                  }`}
                >
                  {contact.headingAccent}
                </span>
              </span>
            </h2>

            {submitted ? (
              <div className="mt-8 rounded-xl border border-[#22C55E]/30 bg-[#169C4B]/10 p-7 text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#169C4B] text-white">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">
                  {isRtl ? 'تم إرسال رسالتك بنجاح' : 'Message sent!'}
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  {isRtl
                    ? 'شكراً لتواصلك، سأرد عليك في أقرب وقت.'
                    : "Thanks for reaching out — I'll get back to you soon."}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#22C55E] hover:text-[#22C55E]"
                >
                  {isRtl ? 'إرسال رسالة أخرى' : 'Send another message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-white/65"
                  >
                    {isRtl ? 'الاسم' : 'Name'}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isRtl ? 'اسمك...' : 'Your Name...'}
                    className="w-full rounded-lg border border-white/12 bg-[#1A1E1B] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#22C55E] focus:bg-[#1E2320] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-white/65"
                  >
                    {isRtl ? 'البريد الإلكتروني' : 'Email'}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@yourmail.com"
                    className={`w-full rounded-lg border border-white/12 bg-[#1A1E1B] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#22C55E] focus:bg-[#1E2320] focus:outline-none ${
                      isRtl ? 'text-right' : 'text-left'
                    }`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-white/65"
                  >
                    {isRtl ? 'الموضوع' : 'Subject'}
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={isRtl ? 'عنوان المشروع أو المساحة...' : 'Title...'}
                    className="w-full rounded-lg border border-white/12 bg-[#1A1E1B] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#22C55E] focus:bg-[#1E2320] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-white/65"
                  >
                    {isRtl ? 'الرسالة' : 'Message'}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={isRtl ? 'اكتب رسالتك هنا...' : 'Type Here...'}
                    className="w-full resize-none rounded-lg border border-white/12 bg-[#1A1E1B] px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder:text-white/35 transition-colors focus:border-[#22C55E] focus:bg-[#1E2320] focus:outline-none"
                  />
                </div>

                {errorMsg ? (
                  <p role="alert" className="text-xs font-medium text-red-400">
                    {errorMsg}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#22C55E] hover:bg-[#169C4B] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
                >
                  {submitting
                    ? isRtl
                      ? 'جارٍ الإرسال...'
                      : 'Sending...'
                    : isRtl
                      ? 'أرسل الآن'
                      : 'Send Now'}
                </button>
              </form>
            )}
          </div>

          {/* RIGHT COLUMN: Short Intro + CMS-Editable 2x2 Contact/Social Grid + Borderless Architectural PNG */}
          <div className="flex flex-col lg:col-span-6 lg:pt-3">
            <p className="text-sm leading-relaxed text-white/65 sm:text-[15px]">
              {contact.intro}
            </p>

            {/* 2x2 Centered Icon + Label + Handle Grid (Editable in Payload CMS -> Contact) */}
            <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-8">
              {/* 1. Email */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group flex cursor-pointer flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22C55E]"
              >
                <span className="text-white/85 transition-colors duration-200 group-hover:text-[#22C55E]">
                  <ContactSocialIcon id="email" />
                </span>
                <span className="mt-2.5 text-sm font-bold text-white transition-colors group-hover:text-[#22C55E]">
                  {copiedEmail
                    ? isRtl
                      ? 'تم النسخ ✓'
                      : 'Copied ✓'
                    : isRtl
                      ? 'البريد الإلكتروني'
                      : 'Email Address'}
                </span>
                <span
                  dir="ltr"
                  className="mt-1 max-w-full truncate text-xs text-white/50"
                >
                  {contact.email}
                </span>
              </button>

              {/* 2..4. CMS Social Links */}
              {visibleSocials.map((social, idx) => (
                <a
                  key={`${social.id}-${idx}`}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22C55E]"
                >
                  <span className="text-white/85 transition-colors duration-200 group-hover:text-[#22C55E]">
                    <ContactSocialIcon id={social.id} />
                  </span>
                  <span className="mt-2.5 text-sm font-bold text-white transition-colors group-hover:text-[#22C55E]">
                    {social.platform}
                  </span>
                  <span
                    dir="ltr"
                    className="mt-1 max-w-full truncate text-xs text-white/50"
                  >
                    {social.handle}
                  </span>
                </a>
              ))}
            </div>

            {/* Borderless Transparent Architectural PNG (inverted cleanly for dark obsidian canvas, emerald plant preserved) */}
            <img
              data-contact-arch
              src="/images/contact-architecture.png"
              alt={
                isRtl
                  ? 'رسم معماري داخلي ثلاثي الأبعاد'
                  : 'Minimalist isometric architectural interior drawing'
              }
              draggable={false}
              loading="lazy"
              className="mx-auto mt-10 w-full max-w-[360px] select-none object-contain invert hue-rotate-180 opacity-90"
            />
          </div>
        </div>
      </div>

      {/* Minimal Dark Footer Strip */}
      <footer className="relative z-10 w-full border-t border-white/10">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-5 text-xs text-white/50 sm:px-8">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-2 rounded-[2px] bg-[#22C55E]" />
            <span className="font-semibold text-white">{resolvedStudioName}</span>
            <span aria-hidden="true" className="text-white/20">·</span>
            <span>{isRtl ? '© 2026 جميع الحقوق محفوظة' : '© 2026 All rights reserved'}</span>
          </div>

          <a
            href="#"
            className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-white/85 transition-colors hover:text-[#22C55E]"
          >
            <span>{isRtl ? 'العودة للأعلى' : 'Back to top'}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </section>
  )
}
