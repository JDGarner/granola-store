import { Link } from 'react-router-dom'
import { Pouch } from '../components/Pouch'
import { ProductCard } from '../components/ProductCard'
import { usePageTitle } from '../../../shared/hooks'
import { products } from '../products'

const promises = [
  { title: 'No added sugar', body: 'Not cane, not coconut, not "natural". None.' },
  { title: 'No sweeteners', body: 'No syrups, no stevia, no fruit concentrates.' },
  { title: 'Sweetened by banana', body: 'Ripe fruit does the work, so it tastes like food.' },
]

const whatsIn = ['Rolled oats', 'Ripe banana', 'Nut butter or cinnamon', 'A pinch of sea salt']
const whatsOut = ['Sugar', 'Honey, maple or syrups', 'Artificial sweeteners', 'Anything you need to look up']

export function Home() {
  usePageTitle('Bunch — banana granola, nothing added')
  const [peanut, almond, cinnamon] = products

  return (
    <>
      <section className="container-page grid items-center gap-12 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-28">
        <div className="animate-rise">
          <p className="eyebrow">Three granolas · no added sugar</p>
          <h1 className="mt-6 font-serif text-5xl leading-[1.02] font-light tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Banana granola. <em className="text-toast">Nothing added.</em>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-bark">
            Toasted oats sweetened only by ripe banana. No sugar, no syrups and no sweeteners, in
            any of them.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to="/#range" className="btn btn-primary">
              Shop the range
            </Link>
            <Link to="/#approach" className="link-underline text-sm font-medium">
              Our approach
            </Link>
          </div>
        </div>

        <div
          className="animate-rise relative mx-auto aspect-square w-full max-w-lg [animation-delay:120ms]"
          role="img"
          aria-label="The three Bunch granola pouches: almond butter, peanut butter and cinnamon"
        >
          <div className="absolute inset-[6%] rounded-full bg-oat" />
          <Pouch
            product={almond}
            decorative
            className="absolute top-[24%] left-[6%] w-[36%] -rotate-[9deg]"
          />
          <Pouch
            product={cinnamon}
            decorative
            className="absolute top-[24%] right-[6%] w-[36%] rotate-[9deg]"
          />
          <Pouch
            product={peanut}
            decorative
            className="absolute top-[13%] left-1/2 w-[46%] -translate-x-1/2 drop-shadow-xl"
          />
        </div>
      </section>

      <section aria-label="What we promise" className="border-y border-line">
        <ul className="container-page grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {promises.map((promise) => (
            <li key={promise.title} className="py-7 sm:px-8 sm:first:pl-0 sm:last:pr-0">
              <p className="font-serif text-lg">{promise.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-bark">{promise.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="range" className="container-page pt-20 sm:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">The range</p>
            <h2 className="mt-4 font-serif text-4xl font-light tracking-tight sm:text-5xl">
              Three ways with banana
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-bark">
            Same short ingredient list. One thing changes each time.
          </p>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section id="approach" className="container-page pt-24 sm:pt-32">
        <div className="grid gap-12 rounded-[2rem] bg-oat px-7 py-14 sm:px-14 sm:py-20 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">Our approach</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight font-light tracking-tight text-balance sm:text-5xl">
              A ripe banana is already sweet enough.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-bark">
              Most granola is closer to dessert than breakfast. Ours starts with fruit instead of
              sugar, so the label is short and you can read all of it.
            </p>
          </div>

          <div className="grid gap-10 self-center sm:grid-cols-2">
            <div>
              <h3 className="eyebrow">What's in</h3>
              <ul className="mt-5 space-y-3">
                {whatsIn.map((item) => (
                  <li key={item} className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-toast" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow">What's not</h3>
              <ul className="mt-5 space-y-3 text-bark">
                {whatsOut.map((item) => (
                  <li key={item} className="line-through decoration-ink/30">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
