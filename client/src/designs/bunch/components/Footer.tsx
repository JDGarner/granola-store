import { Link } from 'react-router-dom'
import { products } from '../products'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line sm:mt-32">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-[1fr_auto_auto] sm:gap-20">
        <div>
          <p className="font-serif text-2xl italic">bunch</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-bark">
            Banana granola with no added sugar and no sweeteners.
          </p>
        </div>

        <nav aria-label="Granolas">
          <p className="eyebrow">Shop</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {products.map((product) => (
              <li key={product.slug}>
                <Link to={`/products/${product.slug}`} className="hover:text-toast">
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="About">
          <p className="eyebrow">About</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/#approach" className="hover:text-toast">
                Our approach
              </Link>
            </li>
            <li>
              <a href="mailto:hello@example.com" className="hover:text-toast">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <p className="container-page py-6 text-xs text-bark">
          © {new Date().getFullYear()} Bunch. Prototype: name, copy and prices are placeholders.
        </p>
      </div>
    </footer>
  )
}
