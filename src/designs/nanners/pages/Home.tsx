import { Link } from 'react-router-dom'
import { usePageTitle } from '../../../shared/hooks'
import { Bag } from '../components/Bag'
import { Burst } from '../components/Burst'
import { FlavourCard } from '../components/FlavourCard'
import { Marquee } from '../components/Marquee'
import { flavours } from '../flavours'

const yep = ['Rolled oats', 'Ripe banana', 'Nut butter or cinnamon', 'A pinch of sea salt']
const nope = ['Sugar', 'Honey, maple or syrups', 'Sweeteners of any kind', 'Sneaky "fruit concentrate"']

export function Home() {
  usePageTitle('Nanners — go bananas, skip the sugar')
  const [peanut, almond, cinnamon] = flavours

  return (
    <>
      <section className="overflow-hidden bg-nana">
        <div className="wrap grid items-center gap-10 pt-12 pb-16 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:pb-20">
          <div className="animate-pop">
            <p className="sticker -rotate-2 bg-paper">No added sugar. Like, none.</p>
            <h1 className="mt-6 font-display text-6xl leading-[0.92] text-balance sm:text-7xl lg:text-[5.5rem]">
              Go bananas.
              <br />
              Skip the sugar.
            </h1>
            <p className="mt-6 max-w-md text-lg font-medium">
              Three seriously crunchy granolas, sweetened by ripe banana and nothing else. No sugar.
              No sweeteners. No funny business.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/#flavours" className="btn btn-ink">
                Meet the flavours
              </Link>
              <Link to="/#truth" className="btn btn-paper">
                What's in it?
              </Link>
            </div>
          </div>

          <div
            className="relative mx-auto aspect-[5/4] w-full max-w-lg"
            role="img"
            aria-label="Three bags of Nanners granola with smiling banana faces"
          >
            <Bag
              flavour={almond}
              decorative
              className="absolute bottom-0 left-[2%] w-[36%] -rotate-[10deg]"
            />
            <Bag
              flavour={cinnamon}
              decorative
              className="absolute right-[2%] bottom-0 w-[36%] rotate-[10deg]"
            />
            <Bag
              flavour={peanut}
              decorative
              className="absolute bottom-[4%] left-1/2 w-[44%] -translate-x-1/2"
            />
            <Burst className="absolute top-0 right-0 w-[30%] text-[clamp(0.85rem,2.6vw,1.35rem)]">
              0g added
              <br />
              sugar
            </Burst>
          </div>
        </div>
      </section>

      <Marquee />

      <section id="flavours" className="wrap pt-20 sm:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-5xl leading-none sm:text-6xl">Pick your crunch</h2>
          <p className="max-w-xs text-sm font-medium">
            Same oats. Same banana. One thing changes, and it changes everything.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {flavours.map((flavour) => (
            <FlavourCard key={flavour.slug} flavour={flavour} />
          ))}
        </div>
      </section>

      <section id="truth" className="wrap pt-24 sm:pt-32">
        <p className="sticker rotate-1 bg-nana">The truth</p>
        <h2 className="mt-5 max-w-3xl font-display text-5xl leading-[0.95] text-balance sm:text-6xl">
          Sweet? Yes. Sugar? Nope.
        </h2>
        <p className="mt-5 max-w-xl text-lg font-medium">
          A ripe banana is already sweet enough. So that is the whole plan: bananas in, sugar out.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="card bg-mint p-7 sm:p-9">
            <h3 className="font-display text-3xl">Yep, that's in there</h3>
            <ul className="mt-6 space-y-3 text-lg font-medium">
              {yep.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper text-sm font-bold"
                  >
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="card bg-pink p-7 sm:p-9 md:translate-y-6 md:rotate-1">
            <h3 className="font-display text-3xl">Nope, not a chance</h3>
            <ul className="mt-6 space-y-3 text-lg font-medium">
              {nope.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper text-sm font-bold"
                  >
                    ✕
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap pt-24 sm:pt-36">
        <div className="card flex flex-col items-center gap-6 bg-nana px-6 py-14 text-center sm:py-20">
          <h2 className="max-w-2xl font-display text-5xl leading-[0.95] text-balance sm:text-6xl">
            Still reading? Go get a spoon.
          </h2>
          <Link to="/#flavours" className="btn btn-ink">
            Pick your crunch
          </Link>
        </div>
      </section>
    </>
  )
}
