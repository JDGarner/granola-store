import type { Flavour } from '../flavours'

type Props = {
  flavour: Flavour
  className?: string
  /** Hide from assistive tech when the tub sits next to the flavour name. */
  decorative?: boolean
}

const COCOA = '#3a2114'

export function Tub({ flavour, className, decorative = false }: Props) {
  return (
    <svg
      viewBox="0 0 220 300"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : `Tub of ${flavour.name} granola`}
      aria-hidden={decorative || undefined}
    >
      <ellipse cx="110" cy="289" rx="80" ry="7" fill={COCOA} opacity="0.14" />

      <rect x="34" y="50" width="152" height="234" rx="24" fill={flavour.color} />
      <rect x="34" y="50" width="152" height="234" rx="24" fill="none" stroke={COCOA} strokeOpacity="0.12" strokeWidth="2" />
      <rect x="46" y="76" width="9" height="180" rx="4.5" fill="#fff" opacity="0.3" />

      <rect x="26" y="20" width="168" height="42" rx="13" fill={COCOA} />
      <rect x="40" y="31" width="140" height="4" rx="2" fill="#fff" opacity="0.18" />

      <path d="M64 264 V158 A46 46 0 0 1 156 158 V264 Z" fill="#fff3dc" />
      <g fill="none" strokeWidth="7" strokeLinecap="round">
        <path d="M78 160 A32 32 0 0 1 142 160" stroke="#cf4520" />
        <path d="M89 160 A21 21 0 0 1 131 160" stroke="#f5b83d" />
        <path d="M100 160 A10 10 0 0 1 120 160" stroke="#a9bf7a" />
      </g>

      <g
        textAnchor="middle"
        fontFamily="Shrikhand, Georgia, serif"
        fontSize="22"
        fill="#cf4520"
      >
        <text x="110" y="194">
          peel
        </text>
        <text x="110" y="215">
          good
        </text>
      </g>
      <g
        textAnchor="middle"
        fontFamily="Outfit, system-ui, sans-serif"
        fontWeight="700"
        fontSize="7.5"
        letterSpacing="0.8"
        fill={COCOA}
      >
        <text x="110" y="236">
          {flavour.label[0]}
        </text>
        <text x="110" y="247">
          {flavour.label[1]}
        </text>
      </g>
    </svg>
  )
}
