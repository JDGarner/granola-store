import { Link } from 'react-router-dom'
import { flavours } from '../flavours'
import { Wave } from './Wave'

export function Footer() {
  return (
    <footer className="mt-24 sm:mt-32">
      <Wave className="text-cocoa" />
      <div className="bg-cocoa text-cream">
        <div className="wrap grid gap-10 pt-10 pb-14 sm:grid-cols-[1fr_auto_auto] sm:gap-20">
          <div>
            <p className="font-display text-5xl leading-none text-mustard">Peel Good</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Banana granola with no added sugar and no sweeteners. Made to be eaten slowly.
            </p>
          </div>

          <nav aria-label="Flavours">
            <p className="text-xs font-semibold tracking-widest text-mustard uppercase">Flavours</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {flavours.map((flavour) => (
                <li key={flavour.slug}>
                  <Link to={`/products/${flavour.slug}`} className="underline-offset-4 hover:underline">
                    {flavour.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="About">
            <p className="text-xs font-semibold tracking-widest text-mustard uppercase">About</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/#recipe" className="underline-offset-4 hover:underline">
                  The recipe
                </Link>
              </li>
              <li>
                <a href="mailto:hello@example.com" className="underline-offset-4 hover:underline">
                  Drop us a line
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="border-t border-cream/15">
          <p className="wrap py-6 text-xs text-cream/70">
            © {new Date().getFullYear()} Peel Good. Prototype: name, copy and prices are
            placeholders.
          </p>
        </div>
      </div>
    </footer>
  )
}
