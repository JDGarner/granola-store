import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../../../shared/cart'
import { formatPrice } from '../../../shared/catalog'
import { usePageTitle } from '../../../shared/hooks'
import { Pouch } from '../components/Pouch'
import { ProductCard } from '../components/ProductCard'
import { QuantityStepper } from '../components/QuantityStepper'
import { getProduct, products } from '../products'
import { NotFound } from './NotFound'

export function ProductPage() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const { add } = useCart()
  const [qty, setQty] = useState(1)

  usePageTitle(product ? `${product.name} granola — Bunch` : 'Page not found — Bunch')
  useEffect(() => setQty(1), [slug])

  if (!product) return <NotFound />

  const others = products.filter((p) => p.slug !== product.slug)
  const details = [
    { title: 'Ingredients', body: `${product.ingredients.join(', ')}. Contains: ${product.contains}` },
    { title: 'Good with', body: product.goodWith },
    { title: 'Storage', body: 'Keep sealed somewhere cool and dry. Best within four weeks of opening.' },
  ]

  return (
    <>
      <div className="container-page pt-8">
        <nav aria-label="Breadcrumb" className="text-sm text-bark">
          <Link to="/#range" className="hover:text-ink">
            Shop
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <span aria-current="page" className="text-ink">
            {product.name}
          </span>
        </nav>
      </div>

      <section className="container-page grid gap-10 pt-8 lg:grid-cols-2 lg:gap-16">
        <div
          className="grid aspect-square place-items-center rounded-[2rem] lg:sticky lg:top-24 lg:self-start"
          style={{ backgroundColor: product.colors.tint }}
        >
          <Pouch product={product} className="animate-rise w-[46%] drop-shadow-xl" />
        </div>

        <div className="lg:py-6">
          <p className="eyebrow">No added sugar · {product.size}</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight font-light tracking-tight text-balance sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-3 font-serif text-xl text-toast italic">{product.tagline}</p>
          <p className="mt-6 font-serif text-2xl tabular-nums">{formatPrice(product.price)}</p>
          <p className="mt-6 max-w-lg leading-relaxed text-bark">{product.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <QuantityStepper value={qty} onChange={setQty} label="Quantity" />
            <button
              type="button"
              onClick={() => add(product.slug, qty)}
              className="btn btn-primary min-w-48 flex-1 sm:flex-none"
            >
              Add to bag · {formatPrice(product.price * qty)}
            </button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2 text-xs font-medium">
            {['No added sugar', 'No sweeteners', 'Sweetened by banana'].map((claim) => (
              <li key={claim} className="rounded-full border border-line px-3 py-1.5 text-bark">
                {claim}
              </li>
            ))}
          </ul>

          <div className="mt-10 border-t border-line">
            {details.map((detail, index) => (
              <details key={detail.title} open={index === 0} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-medium [&::-webkit-details-marker]:hidden">
                  {detail.title}
                  <span
                    aria-hidden="true"
                    className="text-xl leading-none font-light text-bark transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-lg pb-6 text-sm leading-relaxed text-bark">{detail.body}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page grid gap-x-8 gap-y-10 pt-24 sm:grid-cols-2 sm:pt-32 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="eyebrow">Keep going</p>
          <h2 className="mt-4 font-serif text-3xl font-light tracking-tight sm:text-4xl">
            The other two
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-bark">
            Same oats, same banana, nothing added to either.
          </p>
        </div>
        {others.map((other) => (
          <ProductCard key={other.slug} product={other} />
        ))}
      </section>
    </>
  )
}
