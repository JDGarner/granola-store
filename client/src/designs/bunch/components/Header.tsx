import { Link } from 'react-router-dom'
import { useCart } from '../../../shared/cart'

export function Header() {
  const { count, open } = useCart()

  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-cream/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <Link
          to="/"
          className="font-serif text-2xl tracking-tight italic"
          aria-label="Bunch, home"
        >
          bunch
        </Link>

        <nav aria-label="Main" className="flex items-center gap-6 text-sm sm:gap-9">
          <Link to="/#range" className="text-bark transition-colors hover:text-ink">
            Shop
          </Link>
          <Link
            to="/#approach"
            className="text-bark transition-colors hover:text-ink max-[360px]:hidden"
          >
            Our approach
          </Link>
          <button
            type="button"
            onClick={open}
            className="flex cursor-pointer items-center gap-2 font-medium"
            aria-label={`Open bag, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            Bag
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ink px-1.5 text-xs text-cream tabular-nums">
              {count}
            </span>
          </button>
        </nav>
      </div>
    </header>
  )
}
