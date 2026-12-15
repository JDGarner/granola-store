import { Link } from 'react-router-dom'
import { useCart } from '../../../shared/cart'
import { formatPrice } from '../../../shared/catalog'
import { useCheckout } from '../../../shared/checkout'
import { useDialog } from '../../../shared/hooks'
import { getFlavour } from '../flavours'
import { Stepper } from './Stepper'
import { Tub } from './Tub'

export function CartDrawer() {
  const cart = useCart()
  const { count, subtotal, isOpen, close, setQty, remove } = cart
  const panelRef = useDialog<HTMLDivElement>(isOpen, close)
  const { checkout, isPending, failed } = useCheckout()
  const lines = cart.lines.flatMap(({ slug, qty }) => {
    const flavour = getFlavour(slug)
    return flavour ? [{ flavour, qty }] : []
  })

  return (
    <div className={`fixed inset-0 z-40 ${isOpen ? '' : 'pointer-events-none'}`}>
      <div
        onClick={close}
        className={`absolute inset-0 bg-cocoa/45 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your basket"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream shadow-2xl duration-300 ease-out sm:rounded-l-[2.5rem] ${
          isOpen
            ? 'visible translate-x-0 transition-[translate]'
            : 'invisible translate-x-full transition-[translate,visibility]'
        }`}
      >
        <div className="flex h-[4.5rem] shrink-0 items-center justify-between px-6">
          <h2 className="font-display text-2xl text-tomato">Your basket ({count})</h2>
          <button type="button" onClick={close} className="link cursor-pointer text-sm">
            Close
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <p className="font-display text-3xl leading-tight text-tomato">
              Nothing here yet.
              <br />
              No rush.
            </p>
            <Link to="/#flavours" onClick={close} className="btn">
              Meet the flavours
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto px-6 py-2">
              {lines.map(({ flavour, qty }) => (
                <li
                  key={flavour.slug}
                  className="flex gap-4 rounded-3xl p-3"
                  style={{ backgroundColor: flavour.color }}
                >
                  <div className="grid size-24 shrink-0 place-items-center rounded-full bg-cream">
                    <Tub flavour={flavour} decorative className="h-20" />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col py-1 pr-2">
                    <div className="flex justify-between gap-3">
                      <Link
                        to={`/products/${flavour.slug}`}
                        onClick={close}
                        className="font-display text-lg leading-tight underline-offset-4 hover:underline"
                      >
                        {flavour.name}
                      </Link>
                      <p className="text-sm font-semibold tabular-nums">
                        {formatPrice(flavour.price * qty)}
                      </p>
                    </div>
                    <p className="text-xs">
                      {flavour.descriptor} · {flavour.size}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <Stepper
                        size="sm"
                        value={qty}
                        onChange={(next) => setQty(flavour.slug, next)}
                        label={`Quantity of ${flavour.name}`}
                      />
                      <button
                        type="button"
                        onClick={() => remove(flavour.slug)}
                        className="link cursor-pointer text-sm"
                        aria-label={`Remove ${flavour.name} from your basket`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="shrink-0 px-6 pt-4 pb-6">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-semibold">Subtotal</p>
                <p className="font-display text-3xl tabular-nums">{formatPrice(subtotal)}</p>
              </div>
              <p className="mt-1 text-xs">Shipping and taxes calculated at checkout.</p>
              <button type="button" onClick={checkout} disabled={isPending} className="btn mt-4 w-full">
                {isPending ? 'One moment…' : 'Checkout'}
              </button>
              {failed && (
                <p role="alert" className="mt-3 text-center text-xs">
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
