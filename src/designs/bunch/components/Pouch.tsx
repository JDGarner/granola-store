import type { Product } from '../products'

type Props = {
  product: Product
  className?: string
  /** Hide from assistive tech when the pouch sits next to the product name. */
  decorative?: boolean
}

export function Pouch({ product, className, decorative = false }: Props) {
  const { pouch } = product.colors

  return (
    <svg
      viewBox="0 0 240 330"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : `Pouch of ${product.name} granola`}
      aria-hidden={decorative || undefined}
    >
      <ellipse cx="120" cy="316" rx="88" ry="8" fill="#2b2219" opacity="0.1" />

      <path d="M44 34 H196 L210 292 Q211 308 195 308 H45 Q29 308 30 292 Z" fill={pouch} />
      <path d="M170 34 H196 L210 292 Q211 308 195 308 H178 Z" fill="#000" opacity="0.06" />
      <path d="M44 34 H196 L197 56 H43 Z" fill="#000" opacity="0.12" />
      <line x1="50" y1="45" x2="190" y2="45" stroke="#fff" strokeWidth="1" opacity="0.35" />

      <rect x="58" y="96" width="124" height="158" rx="6" fill="#f8f3ea" />
      <path
        d="M92 114 C98 142 142 142 148 114 C138 130 102 130 92 114 Z"
        fill="#f0c75e"
        transform="rotate(-10 120 126)"
      />
      <text
        x="120"
        y="176"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontStyle="italic"
        fontSize="30"
        fill="#2b2219"
      >
        bunch
      </text>
      <line x1="106" y1="189" x2="134" y2="189" stroke={pouch} strokeWidth="1.5" />
      <g
        textAnchor="middle"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="600"
        fill="#2b2219"
        fontSize="8.5"
        letterSpacing="1.6"
      >
        <text x="120" y="208">
          BANANA &amp;
        </text>
        <text x="120" y="221">
          {product.partner.toUpperCase()}
        </text>
      </g>
      <text
        x="120"
        y="242"
        textAnchor="middle"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="6"
        letterSpacing="1.2"
        fill="#6b5d4d"
      >
        NO ADDED SUGAR
      </text>
    </svg>
  )
}
