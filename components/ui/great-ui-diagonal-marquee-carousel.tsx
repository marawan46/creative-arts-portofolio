'use client'

import React from 'react'
import { cn } from '@/lib/utils'

export interface CardItem {
  id: string | number
  url: string
  title: string
}

export interface DiagonalMarqueeCarouselProps {
  cards?: CardItem[]
  angle?: number
  baseSpeed?: number
  alternateDirections?: boolean
  className?: string
  cardClassName?: string
  fadeClassName?: string
}

const DEFAULT_CARDS: CardItem[] = [
  {
    id: 1,
    url: '/images/projects/project-01.svg',
    title: 'Kinetic Type Studio',
  },
  {
    id: 2,
    url: '/images/projects/project-02.svg',
    title: 'Cairo Noise Series',
  },
  {
    id: 3,
    url: '/images/projects/project-03.svg',
    title: 'Ink & Form Studies',
  },
  {
    id: 4,
    url: '/images/projects/project-04.svg',
    title: 'Orbital Play 3D',
  },
  {
    id: 5,
    url: '/images/projects/project-05.svg',
    title: 'Raw Paper Zine 04',
  },
  {
    id: 6,
    url: '/images/projects/project-06.svg',
    title: 'Verve Mono System',
  },
]

const Card = ({ card, className }: { card: CardItem; className?: string }) => {
  return (
    <div
      className={cn(
        'group relative h-[220px] w-[300px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#141715] shadow-2xl sm:h-[260px] sm:w-[360px] lg:h-[300px] lg:w-[400px]',
        className,
      )}
    >
      <img
        src={card.url}
        alt={card.title}
        loading="lazy"
        draggable={false}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/45" />
    </div>
  )
}

const MarqueeRow = ({
  cards,
  speed,
  direction,
  cardClassName,
}: {
  cards: CardItem[]
  speed: number
  direction: 1 | -1
  cardClassName?: string
}) => {
  const animationClass = direction === -1 ? 'animate-marquee-left' : 'animate-marquee-right'

  return (
    <div dir="ltr" className="flex w-full overflow-hidden">
      <div
        className={cn(
          'flex shrink-0 hover:[animation-play-state:paused]',
          animationClass,
        )}
        style={{ '--speed': `${speed}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0">
          {cards.map((card, idx) => (
            <div key={`${card.id}-${idx}`} className="shrink-0 pr-6 sm:pr-8">
              <Card card={card} className={cardClassName} />
            </div>
          ))}
        </div>
        <div className="flex shrink-0">
          {cards.map((card, idx) => (
            <div key={`${card.id}-${idx}-copy`} className="shrink-0 pr-6 sm:pr-8">
              <Card card={card} className={cardClassName} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function DiagonalMarqueeCarousel({
  cards = DEFAULT_CARDS,
  angle = -25,
  baseSpeed = 120,
  alternateDirections = true,
  className = '',
  cardClassName = '',
  fadeClassName = '',
}: DiagonalMarqueeCarouselProps) {
  const safeCards = cards.length > 0 ? cards : DEFAULT_CARDS
  const rotationStyle = {
    transform: `rotate(${angle}deg)`,
  }

  const rowCards = [...safeCards, ...safeCards, ...safeCards]
  const rowCardsReverse = [...rowCards].reverse()

  return (
    <div
      dir="ltr"
      className={cn(
        'relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#0E110F]',
        className,
      )}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes marquee-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes marquee-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .animate-marquee-left {
          animation: marquee-left var(--speed) linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right var(--speed) linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-left,
          .animate-marquee-right {
            animation-play-state: paused;
          }
        }
      `,
        }}
      />
      <div className="absolute z-0 flex w-[220vw] flex-col gap-6 sm:gap-8" style={rotationStyle}>
        <MarqueeRow
          cards={rowCards}
          speed={baseSpeed}
          direction={-1}
          cardClassName={cardClassName}
        />
        <MarqueeRow
          cards={rowCardsReverse}
          speed={baseSpeed - 15 > 20 ? baseSpeed - 15 : 30}
          direction={alternateDirections ? 1 : -1}
          cardClassName={cardClassName}
        />
        <MarqueeRow
          cards={rowCards}
          speed={baseSpeed + 15}
          direction={-1}
          cardClassName={cardClassName}
        />
        <MarqueeRow
          cards={rowCardsReverse}
          speed={baseSpeed - 6 > 20 ? baseSpeed - 6 : 35}
          direction={alternateDirections ? 1 : -1}
          cardClassName={cardClassName}
        />
        <MarqueeRow
          cards={rowCards}
          speed={baseSpeed + 24}
          direction={-1}
          cardClassName={cardClassName}
        />
      </div>

      <div
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 z-10 h-1/4 bg-gradient-to-b from-[#F5F7F5] via-[#F5F7F5]/65 to-transparent',
          fadeClassName,
        )}
      />
      <div
        className={cn(
          'pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/4 bg-gradient-to-t from-[#F5F7F5] via-[#F5F7F5]/65 to-transparent',
          fadeClassName,
        )}
      />
    </div>
  )
}
