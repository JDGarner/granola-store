import { Link } from 'react-router-dom'
import { useCart } from '../../../shared/cart'
import { formatPrice } from '../../../shared/catalog'
import type { Flavour } from '../flavours'
import { Tub } from './Tub'

type Props = {
  flavour: Flavour
  number: number
  /** Puts the tub on the right at wide sizes, so rows alternate. */
  flip?: boolean
}

export function FlavourRow({ flavour, number, flip = false }: Props) {
  const { add } = useCart()
  const href = `/products/${flavour.slug}`

  return (
    <article
      className="group grid items-center gap-8 rounded-[2.5rem] p-7 sm:p-12 md:grid-cols-2 md:gap-12"
      style={{ backgroundColor: flavour.color }}
    >
      <Link
        to={href}
        tabIndex={-1}
        aria-hidden="true"
        className={`mx-auto grid aspect-square w-full max-w-72 place-items-center rounded-full bg-cream ${flip ? 'md:order-last' : ''}`}
      >
        <Tub
          flavour={flavour}
          decorative
          className="w-[62%] transition-[rotate,translate] duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-6"
        />
      </Link>

      <div>
        <p className="text-sm font-semibold tracking-widest uppercase">No. {number}</p>
        <h3 className="mt-2 font-display text-4xl leading-[1.05] sm:text-5xl">
          <Link to={href} className="decoration-[3px] underline-offset-[6px] hover:underline hover:decoration-wavy">
            {flavour.name}
          </Link>
        </h3>
        <p className="pill mt-4">{flavour.descriptor}</p>
        <p className="mt-4 max-w-md text-lg">{flavour.description}</p>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <button
            type="button"
            onClick={() => add(flavour.slug)}
            className="btn"
            aria-label={`Add ${flavour.name} to your basket`}
          >
            Add to basket · {formatPrice(flavour.price)}
          </button>
          <Link to={href} className="link text-sm" aria-label={`More about ${flavour.name}`}>
            Tell me more
          </Link>
        </div>
      </div>
    </article>
  )
}
