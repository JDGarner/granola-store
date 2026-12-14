import type { Flavour } from '../flavours'

type Props = {
  flavour: Flavour
  className?: string
  /** Hide from assistive tech when the bag sits next to the flavour name. */
  decorative?: boolean
}

const INK = '#17150f'

export function Bag({ flavour, className, decorative = false }: Props) {
  return (
    <svg
      viewBox="0 0 240 324"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : `Bag of ${flavour.name} granola`}
      aria-hidden={decorative || undefined}
    >
      <g stroke={INK} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M42 40 H198 L214 290 Q215 310 195 310 H45 Q25 310 26 290 Z"
          fill={flavour.color}
        />
        <path d="M42 40 H198 L199.6 66 H40.4 Z" fill={INK} fillOpacity="0.18" />

        {/* A face whose smile is a banana. */}
        <circle cx="120" cy="170" r="60" fill="#fff9ea" />
        <path
          d="M80 164 C86 214 154 214 160 164 C150 192 90 192 80 164 Z"
          fill="#ffd43b"
          strokeWidth="4"
        />
      </g>
      <circle cx="101" cy="150" r="6" fill={INK} />
      <circle cx="139" cy="150" r="6" fill={INK} />

      <text
        x="120"
        y="98"
        textAnchor="middle"
        fontFamily="'Bagel Fat One', system-ui, sans-serif"
        fontSize="27"
        fill={INK}
      >
        nanners
      </text>
      <g
        textAnchor="middle"
        fontFamily="'DM Sans', system-ui, sans-serif"
        fontWeight="700"
        fontSize="13"
        letterSpacing="1"
        fill={INK}
      >
        <text x="120" y="262">
          {flavour.label[0]}
        </text>
        <text x="120" y="279">
          {flavour.label[1]}
        </text>
      </g>
    </svg>
  )
}
