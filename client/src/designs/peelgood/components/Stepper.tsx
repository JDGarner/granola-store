import { MAX_QTY } from '../../../shared/cart'

type Props = {
  value: number
  onChange: (value: number) => void
  label: string
  size?: 'sm' | 'md'
}

export function Stepper({ value, onChange, label, size = 'md' }: Props) {
  const button = `${size === 'sm' ? 'size-7' : 'size-9'} grid cursor-pointer place-items-center rounded-full bg-cocoa text-base leading-none font-semibold text-cream transition-transform hover:scale-110 disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:scale-100`

  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex ${size === 'sm' ? 'h-9 gap-1.5 px-1' : 'h-12 gap-2 px-1.5'} items-center rounded-full bg-cream ring-2 ring-cocoa/15`}
    >
      <button
        type="button"
        className={button}
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="min-w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={button}
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QTY}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}
