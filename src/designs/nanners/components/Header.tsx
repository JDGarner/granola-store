import { Link } from 'react-router-dom'
import { useCart } from '../../../shared/cart'

export function Header() {
  const { count, open } = useCart()

  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink bg-paper">
      <div className="wrap flex h-[4.5rem] items-center justify-between">
        <Link
          to="/"
          className="font-display text-3xl leading-none transition-transform hover:-rotate-3"
          aria-label="Nanners, home"
        >
          nanners<span className="text-pink">.</span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-5 text-sm font-bold sm:gap-8">
          <Link to="/#flavours" className="underline-offset-4 hover:underline">
            Flavours
          </Link>
          <Link
            to="/#truth"
            className="underline-offset-4 hover:underline max-[400px]:hidden"
          >
            The truth
          </Link>
          <button
            type="button"
            onClick={open}
            className="btn h-10 bg-nana px-4"
            aria-label={`Open your stash, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            Stash
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-xs text-paper tabular-nums">
              {count}
            </span>
          </button>
        </nav>
      </div>
    </header>
  )
}
