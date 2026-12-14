import { Link } from 'react-router-dom'
import { useCart } from '../../../shared/cart'
import { formatPrice } from '../../../shared/catalog'
import type { Flavour } from '../flavours'
import { Bag } from './Bag'

export function FlavourCard({ flavour }: { flavour: Flavour }) {
  const { add } = useCart()
  const href = `/products/${flavour.slug}`

  return (
    <article className="card group flex flex-col overflow-hidden bg-paper transition-[translate,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_var(--color-ink)]">
      <Link
        to={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative grid aspect-square place-items-center border-b-2 border-ink"
        style={{ backgroundColor: flavour.color }}
      >
        <Bag flavour={flavour} decorative className="w-[56%] group-hover:animate-wiggle" />
        <span className="sticker absolute top-4 right-4 rotate-6 bg-paper">
          {formatPrice(flavour.price)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold tracking-widest uppercase">{flavour.descriptor}</p>
        <h3 className="mt-2 font-display text-3xl leading-none">
          <Link to={href} className="underline-offset-4 hover:underline">
            {flavour.name}
          </Link>
        </h3>
        <p className="mt-3 mb-6 text-sm">{flavour.tagline}</p>

        <button
          type="button"
          onClick={() => add(flavour.slug)}
          className="btn btn-ink mt-auto w-full"
          aria-label={`Add ${flavour.name} to your stash`}
        >
          Chuck it in
        </button>
      </div>
    </article>
  )
}
