import { MAX_QTY } from '../../../shared/cart'

type Props = {
  value: number
  onChange: (value: number) => void
  label: string
  size?: 'sm' | 'md'
}

export function Stepper({ value, onChange, label, size = 'md' }: Props) {
  const button = `${size === 'sm' ? 'w-9' : 'w-11'} h-full cursor-pointer text-lg font-bold leading-none transition-colors hover:bg-nana disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent`

  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex ${size === 'sm' ? 'h-9' : 'h-12'} items-center overflow-hidden rounded-full border-2 border-ink bg-paper`}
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
      <span className="min-w-7 text-center text-sm font-bold tabular-nums" aria-live="polite">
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
