import { Link } from 'react-router-dom'
import { flavours } from '../flavours'

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-ink text-paper sm:mt-32">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-[1fr_auto_auto] sm:gap-20">
        <div>
          <p className="font-display text-6xl leading-none text-nana sm:text-7xl">nanners.</p>
          <p className="mt-4 max-w-xs text-sm">
            Banana granola with no added sugar and no sweeteners. Loud crunch included.
          </p>
        </div>

        <nav aria-label="Flavours">
          <p className="text-xs font-bold tracking-widest text-nana uppercase">Flavours</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {flavours.map((flavour) => (
              <li key={flavour.slug}>
                <Link
                  to={`/products/${flavour.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {flavour.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="About">
          <p className="text-xs font-bold tracking-widest text-nana uppercase">About</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/#truth" className="underline-offset-4 hover:underline">
                The truth
              </Link>
            </li>
            <li>
              <a href="mailto:hello@example.com" className="underline-offset-4 hover:underline">
                Say hi
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t-2 border-paper/20">
        <p className="wrap py-6 text-xs text-paper/70">
          © {new Date().getFullYear()} Nanners. Prototype: name, copy and prices are placeholders.
        </p>
      </div>
    </footer>
  )
}
