import { MAX_QTY } from '../../../shared/cart'

type Props = {
  value: number
  onChange: (value: number) => void
  label: string
  size?: 'sm' | 'md'
}

export function QuantityStepper({ value, onChange, label, size = 'md' }: Props) {
  const height = size === 'sm' ? 'h-9' : 'h-12'
  const button = `${size === 'sm' ? 'w-9' : 'w-11'} h-full cursor-pointer text-lg leading-none text-bark transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-30`

  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex ${height} items-center rounded-full border border-ink/20`}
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
      <span className="min-w-6 text-center text-sm font-medium tabular-nums" aria-live="polite">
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
