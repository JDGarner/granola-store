import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../../../shared/cart'
import { formatPrice } from '../../../shared/catalog'
import { usePageTitle } from '../../../shared/hooks'
import { Bag } from '../components/Bag'
import { FlavourCard } from '../components/FlavourCard'
import { Stepper } from '../components/Stepper'
import { flavours, getFlavour } from '../flavours'
import { NotFound } from './NotFound'

export function ProductPage() {
  const { slug } = useParams()
  const flavour = getFlavour(slug)
  const { add } = useCart()
  const [qty, setQty] = useState(1)

  usePageTitle(flavour ? `${flavour.name} granola — Nanners` : 'Page not found — Nanners')
  useEffect(() => setQty(1), [slug])

  if (!flavour) return <NotFound />

  const others = flavours.filter((f) => f.slug !== flavour.slug)
  const details = [
    { title: "What's in it", body: `${flavour.ingredients.join(', ')}. Contains: ${flavour.contains}` },
    { title: 'Eat it with', body: flavour.goodWith },
    { title: 'Keep it crunchy', body: 'Seal the bag and keep it somewhere cool and dry. Best within four weeks of opening.' },
  ]

  return (
    <>
      <section className="border-b-2 border-ink" style={{ backgroundColor: flavour.color }}>
        <div className="wrap grid items-center gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-16">
          <div className="order-last lg:order-none">
            <nav aria-label="Breadcrumb" className="text-sm font-bold">
              <Link to="/#flavours" className="underline underline-offset-4">
                Flavours
              </Link>
              <span aria-hidden="true" className="mx-2">
                /
              </span>
              <span aria-current="page">{flavour.name}</span>
            </nav>

            <p className="sticker mt-8 -rotate-2 bg-paper">{flavour.descriptor}</p>
            <h1 className="mt-5 font-display text-6xl leading-[0.92] text-balance sm:text-7xl">
              {flavour.name}
            </h1>
            <p className="mt-4 text-xl font-bold">{flavour.tagline}</p>
            <p className="mt-5 max-w-lg text-lg font-medium">{flavour.description}</p>

            <p className="mt-7 font-display text-4xl tabular-nums">
              {formatPrice(flavour.price)}{' '}
              <span className="font-sans text-base font-bold">/ {flavour.size}</span>
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Stepper value={qty} onChange={setQty} label="Quantity" />
              <button
                type="button"
                onClick={() => add(flavour.slug, qty)}
                className="btn btn-ink min-w-52 flex-1 sm:flex-none"
              >
                Chuck it in · {formatPrice(flavour.price * qty)}
              </button>
            </div>
          </div>

          <div className="relative mx-auto grid aspect-square w-full max-w-md place-items-center rounded-full border-2 border-ink bg-paper shadow-hard">
            <Bag flavour={flavour} className="w-[58%] animate-pop" />
            <span className="sticker absolute top-[8%] right-0 rotate-12 bg-nana text-sm">
              0g added sugar
            </span>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-5 pt-14 md:grid-cols-3">
        {details.map((detail) => (
          <div key={detail.title} className="card bg-paper p-6">
            <h2 className="font-display text-2xl">{detail.title}</h2>
            <p className="mt-3 text-sm leading-relaxed font-medium">{detail.body}</p>
          </div>
        ))}
      </section>

      <section className="wrap pt-24 sm:pt-28">
        <h2 className="font-display text-5xl leading-none sm:text-6xl">More crunch</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:max-w-4xl">
          {others.map((other) => (
            <FlavourCard key={other.slug} flavour={other} />
          ))}
        </div>
      </section>
    </>
  )
}
