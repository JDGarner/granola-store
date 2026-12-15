import { Link } from 'react-router-dom'
import { useCart } from '../../../shared/cart'
import { formatPrice } from '../../../shared/catalog'
import type { Product } from '../products'
import { Pouch } from './Pouch'

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const href = `/products/${product.slug}`

  return (
    <article className="group flex flex-col">
      <Link
        to={href}
        tabIndex={-1}
        aria-hidden="true"
        className="grid aspect-[4/5] place-items-center overflow-hidden rounded-3xl"
        style={{ backgroundColor: product.colors.tint }}
      >
        <Pouch
          product={product}
          decorative
          className="w-[52%] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-[-2deg]"
        />
      </Link>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl leading-snug">
            <Link to={href} className="hover:text-toast">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-bark">{product.tagline}</p>
        </div>
        <p className="pt-1 text-sm font-medium tabular-nums">{formatPrice(product.price)}</p>
      </div>

      <button
        type="button"
        onClick={() => add(product.slug)}
        className="btn btn-outline mt-5 h-11 w-full"
        aria-label={`Add ${product.name} to bag`}
      >
        Add to bag
      </button>
    </article>
  )
}
