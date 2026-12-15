import { Link } from 'react-router-dom'
import { useCart } from '../../../shared/cart'
import { formatPrice } from '../../../shared/catalog'
import { useCheckout } from '../../../shared/checkout'
import { useDialog } from '../../../shared/hooks'
import { getProduct } from '../products'
import { Pouch } from './Pouch'
import { QuantityStepper } from './QuantityStepper'

export function CartDrawer() {
  const cart = useCart()
  const { count, subtotal, isOpen, close, setQty, remove } = cart
  const panelRef = useDialog<HTMLDivElement>(isOpen, close)
  const { checkout, isPending, failed } = useCheckout()
  const lines = cart.lines.flatMap(({ slug, qty }) => {
    const product = getProduct(slug)
    return product ? [{ product, qty }] : []
  })

  return (
    <div className={`fixed inset-0 z-40 ${isOpen ? '' : 'pointer-events-none'}`}>
      <div
        onClick={close}
        className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream shadow-2xl duration-300 ease-out ${
          isOpen
            ? 'visible translate-x-0 transition-[translate]'
            : 'invisible translate-x-full transition-[translate,visibility]'
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-6">
          <h2 className="font-serif text-xl">
            Your bag <span className="text-bark">({count})</span>
          </h2>
          <button
            type="button"
            onClick={close}
            className="cursor-pointer text-sm text-bark hover:text-ink"
          >
            Close
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="font-serif text-2xl">Your bag is empty.</p>
            <Link to="/#range" onClick={close} className="btn btn-primary">
              Shop the range
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {lines.map(({ product, qty }) => (
                <li key={product.slug} className="flex gap-4 py-5">
                  <div
                    className="grid h-24 w-20 shrink-0 place-items-center rounded-xl"
                    style={{ backgroundColor: product.colors.tint }}
                  >
                    <Pouch product={product} decorative className="h-20" />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <Link
                        to={`/products/${product.slug}`}
                        onClick={close}
                        className="font-serif text-lg leading-snug hover:text-toast"
                      >
                        {product.name}
                      </Link>
                      <p className="text-sm font-medium tabular-nums">
                        {formatPrice(product.price * qty)}
                      </p>
                    </div>
                    <p className="text-sm text-bark">{product.size}</p>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <QuantityStepper
                        size="sm"
                        value={qty}
                        onChange={(next) => setQty(product.slug, next)}
                        label={`Quantity of ${product.name}`}
                      />
                      <button
                        type="button"
                        onClick={() => remove(product.slug)}
                        className="link-underline cursor-pointer text-sm text-bark"
                        aria-label={`Remove ${product.name} from bag`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="shrink-0 border-t border-line px-6 py-6">
              <div className="flex items-baseline justify-between">
                <p className="text-sm text-bark">Subtotal</p>
                <p className="font-serif text-2xl tabular-nums">{formatPrice(subtotal)}</p>
              </div>
              <p className="mt-1 text-xs text-bark">Shipping and taxes calculated at checkout.</p>
              <button
                type="button"
                onClick={checkout}
                disabled={isPending}
                className="btn btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-ink"
              >
                {isPending ? 'One moment…' : 'Checkout'}
              </button>
              {failed && (
                <p role="alert" className="mt-3 text-center text-xs text-bark">
                  Checkout didn't start. Please try again.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
