import { Link } from 'react-router-dom'
import { usePageTitle } from '../../../shared/hooks'
import { FlavourRow } from '../components/FlavourRow'
import { Tub } from '../components/Tub'
import { Wave } from '../components/Wave'
import { flavours } from '../flavours'

const stamps = [
  { text: ['No added', 'sugar'], tilt: '-rotate-6' },
  { text: ['No', 'sweeteners'], tilt: 'rotate-3' },
  { text: ['Sweet from', 'banana'], tilt: '-rotate-3' },
]

const recipe = ['Rolled oats', 'Ripe banana', 'Nut butter or cinnamon', 'A pinch of sea salt']
const leftOut = ['Sugar', 'Honey, maple or syrups', 'Sweeteners of any kind']

export function Home() {
  usePageTitle('Peel Good — granola that makes you peel good')
  const [peanut, almond, cinnamon] = flavours

  return (
    <>
      <section className="overflow-hidden">
        <div className="wrap animate-rise pt-10 text-center sm:pt-12">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase">
            Banana granola · no added sugar
          </p>
          <h1 className="mx-auto mt-5 max-w-4xl font-display text-5xl leading-[1.05] text-balance text-tomato sm:text-6xl lg:text-7xl">
            Granola that makes you peel good.
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg">
            Three easy-going granolas, sweetened by ripe banana and nothing else. No sugar, no
            sweeteners, no hurry.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <Link to="/#flavours" className="btn">
              Meet the flavours
            </Link>
            <Link to="/#recipe" className="link text-sm">
              Read the recipe
            </Link>
          </div>
        </div>

        <div
          className="relative mx-auto mt-10 aspect-[2/1] w-full max-w-3xl sm:mt-12"
          role="img"
          aria-label="Three tubs of Peel Good granola in front of a retro rainbow"
        >
          <svg viewBox="0 0 800 400" aria-hidden="true" className="absolute inset-0 size-full">
            <circle cx="400" cy="400" r="390" className="fill-tomato" />
            <circle cx="400" cy="400" r="310" className="fill-mustard" />
            <circle cx="400" cy="400" r="230" className="fill-pink" />
            <circle cx="400" cy="400" r="150" className="fill-sage" />
          </svg>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-[3%]">
            <Tub flavour={almond} decorative className="w-[19%] animate-bob" />
            <Tub
              flavour={peanut}
              decorative
              className="w-[24%] animate-bob [animation-delay:-1.1s]"
            />
            <Tub
              flavour={cinnamon}
              decorative
              className="w-[19%] animate-bob [animation-delay:-2.2s]"
            />
          </div>
        </div>
      </section>

      <section aria-label="What we promise" className="bg-mustard">
        <ul className="wrap flex flex-wrap justify-center gap-6 pt-12 pb-6 sm:gap-14 sm:pt-16">
          {stamps.map((stamp) => (
            <li
              key={stamp.text.join(' ')}
              className={`grid size-36 place-items-center rounded-full bg-cream p-2 sm:size-44 ${stamp.tilt}`}
            >
              <p className="grid size-full place-items-center rounded-full border-2 border-dashed border-cocoa/40 text-center font-display text-xl leading-tight sm:text-2xl">
                <span>
                  {stamp.text[0]}
                  <br />
                  {stamp.text[1]}
                </span>
              </p>
            </li>
          ))}
        </ul>
        <Wave className="text-cream" />
      </section>

      <section id="flavours" className="wrap pt-16 sm:pt-24">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase">The flavours</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-tomato sm:text-6xl">
            Three good moods
          </h2>
        </div>

        <div className="mt-12 space-y-8">
          {flavours.map((flavour, index) => (
            <FlavourRow
              key={flavour.slug}
              flavour={flavour}
              number={index + 1}
              flip={index % 2 === 1}
            />
          ))}
        </div>
      </section>

      <section id="recipe" className="mt-24 sm:mt-32">
        <Wave className="text-sage" />
        <div className="bg-sage">
          <div className="wrap grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] uppercase">The recipe</p>
              <h2 className="mt-3 font-display text-4xl leading-[1.08] text-balance sm:text-6xl">
                A very short list.
              </h2>
              <p className="mt-6 max-w-md text-lg">
                A ripe banana is already sweet enough, so we let it do the sweetening and leave the
                sugar on the shelf. That's the whole secret.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="-rotate-2 rounded-[2rem] bg-cream p-8 shadow-xl sm:p-10">
                <h3 className="font-display text-2xl text-tomato">What goes in</h3>
                <ol className="mt-5 divide-y-2 divide-dashed divide-cocoa/20 text-lg">
                  {recipe.map((item, index) => (
                    <li key={item} className="flex items-baseline gap-4 py-3">
                      <span className="font-display text-tomato">{index + 1}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="relative mt-[-1.5rem] ml-auto w-[78%] rotate-3 rounded-[1.75rem] bg-mustard p-6 shadow-xl sm:mr-[-2rem]">
                <h3 className="font-display text-xl">Left out on purpose</h3>
                <ul className="mt-3 space-y-1.5">
                  {leftOut.map((item) => (
                    <li key={item} className="line-through decoration-cocoa/50 decoration-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <Wave className="rotate-180 text-sage" />
      </section>
    </>
  )
}
