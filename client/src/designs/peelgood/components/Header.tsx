import { Link } from 'react-router-dom'
import { useCart } from '../../../shared/cart'

export function Header() {
  const { count, open } = useCart()

  return (
    <header className="sticky top-0 z-30 bg-cream/90 backdrop-blur-md">
      <div className="wrap flex h-[4.5rem] items-center justify-between">
        <Link
          to="/"
          className="font-display text-[1.7rem] leading-none text-tomato transition-transform hover:-rotate-2"
          aria-label="Peel Good, home"
        >
          Peel Good
        </Link>

        <nav aria-label="Main" className="flex items-center gap-5 text-sm font-semibold sm:gap-8">
          <Link to="/#flavours" className="decoration-2 underline-offset-4 hover:underline hover:decoration-wavy">
            Flavours
          </Link>
          <Link
            to="/#recipe"
            className="decoration-2 underline-offset-4 hover:underline hover:decoration-wavy max-[420px]:hidden"
          >
            The recipe
          </Link>
          <button
            type="button"
            onClick={open}
            className="btn h-10 px-4"
            aria-label={`Open your basket, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            Basket
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-mustard px-1 text-xs text-cocoa tabular-nums">
              {count}
            </span>
          </button>
        </nav>
      </div>
    </header>
  )
}
