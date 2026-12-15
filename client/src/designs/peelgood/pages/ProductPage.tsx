import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../../../shared/cart'
import { formatPrice } from '../../../shared/catalog'
import { usePageTitle } from '../../../shared/hooks'
import { Stepper } from '../components/Stepper'
import { Tub } from '../components/Tub'
import { flavours, getFlavour } from '../flavours'
import { NotFound } from './NotFound'

export function ProductPage() {
  const { slug } = useParams()
  const flavour = getFlavour(slug)
  const { add } = useCart()
  const [qty, setQty] = useState(1)

  usePageTitle(flavour ? `${flavour.name} granola — Peel Good` : 'Page not found — Peel Good')
  useEffect(() => setQty(1), [slug])

  if (!flavour) return <NotFound />

  const others = flavours.filter((f) => f.slug !== flavour.slug)
  const details = [
    { title: "What's inside", body: `${flavour.ingredients.join(', ')}. Contains: ${flavour.contains}` },
    { title: 'Lovely with', body: flavour.goodWith },
    { title: 'Keeping it fresh', body: 'Pop the lid back on and keep it somewhere cool and dry. Best within four weeks of opening.' },
  ]

  return (
    <>
      <section className="wrap grid items-center gap-10 pt-8 lg:grid-cols-2 lg:gap-16 lg:pt-12">
        <div className="relative mx-auto w-full max-w-md">
          <div
            className="flex aspect-[4/5] items-end justify-center rounded-t-full rounded-b-[2.5rem] pb-[9%]"
            style={{ backgroundColor: flavour.color }}
          >
            <Tub flavour={flavour} className="w-[54%] animate-rise" />
          </div>
          <p className="absolute top-[6%] right-0 grid size-28 rotate-12 place-items-center rounded-full bg-cream p-1.5 shadow-lg sm:size-32">
            <span className="grid size-full place-items-center rounded-full border-2 border-dashed border-cocoa/40 text-center font-display text-base leading-tight sm:text-lg">
              No added
              <br />
              sugar
            </span>
          </p>
        </div>

        <div>
          <nav aria-label="Breadcrumb" className="text-sm font-semibold">
            <Link to="/#flavours" className="link">
              Flavours
            </Link>
            <span aria-hidden="true" className="mx-2">
              /
            </span>
            <span aria-current="page">{flavour.name}</span>
          </nav>

          <h1 className="mt-6 font-display text-5xl leading-[1.05] text-balance text-tomato sm:text-6xl">
            {flavour.name}
          </h1>
          <p className="pill mt-5 bg-mustard">{flavour.descriptor}</p>
          <p className="mt-5 text-xl font-semibold">{flavour.tagline}</p>
          <p className="mt-3 max-w-lg text-lg">{flavour.description}</p>

          <p className="mt-7 font-display text-3xl tabular-nums">
            {formatPrice(flavour.price)}{' '}
            <span className="font-sans text-base font-semibold">/ {flavour.size}</span>
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Stepper value={qty} onChange={setQty} label="Quantity" />
            <button
              type="button"
              onClick={() => add(flavour.slug, qty)}
              className="btn min-w-52 flex-1 sm:flex-none"
            >
              Add to basket · {formatPrice(flavour.price * qty)}
            </button>
          </div>

          <div className="mt-9 space-y-3">
            {details.map((detail, index) => (
              <details
                key={detail.title}
                open={index === 0}
                className="group rounded-3xl bg-white/60 px-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-3xl py-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {detail.title}
                  <span
                    aria-hidden="true"
                    className="grid size-7 place-items-center rounded-full bg-cocoa text-lg leading-none text-cream transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-lg pb-5 text-sm leading-relaxed">{detail.body}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap pt-24 sm:pt-28">
        <h2 className="text-center font-display text-4xl text-tomato sm:text-5xl">
          Two more good moods
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {others.map((other) => (
            <article
              key={other.slug}
              className="group flex items-center gap-5 rounded-[2.5rem] p-5 sm:gap-7 sm:p-7"
              style={{ backgroundColor: other.color }}
            >
              <div className="grid size-28 shrink-0 place-items-center rounded-full bg-cream sm:size-36">
                <Tub
                  flavour={other}
                  decorative
                  className="w-[62%] transition-[rotate] duration-500 group-hover:rotate-6"
                />
              </div>
              <div>
                <h3 className="font-display text-2xl leading-tight sm:text-3xl">
                  <Link
                    to={`/products/${other.slug}`}
                    className="decoration-2 underline-offset-4 hover:underline hover:decoration-wavy"
                  >
                    {other.name}
                  </Link>
                </h3>
                <p className="mt-1 text-sm font-semibold">{other.descriptor}</p>
                <button
                  type="button"
                  onClick={() => add(other.slug)}
                  className="btn mt-4 h-10 px-5"
                  aria-label={`Add ${other.name} to your basket`}
                >
                  Add · {formatPrice(other.price)}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
