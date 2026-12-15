import type { ReactNode } from 'react'

const SPIKES = 16
const points = Array.from({ length: SPIKES * 2 }, (_, i) => {
  const radius = i % 2 === 0 ? 50 : 42
  const angle = (Math.PI * i) / SPIKES
  return `${(50 + radius * Math.cos(angle)).toFixed(2)},${(50 + radius * Math.sin(angle)).toFixed(2)}`
}).join(' ')

/** A starburst sticker. The shape turns slowly; the text stays put so it is readable. */
export function Burst({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative grid aspect-square place-items-center ${className}`}>
      <svg
        viewBox="-3 -3 106 106"
        aria-hidden="true"
        className="absolute inset-0 size-full animate-spin-slow"
      >
        <polygon
          points={points}
          className="fill-pink stroke-ink"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
      <p className="relative -rotate-12 text-center font-display leading-none">{children}</p>
    </div>
  )
}
