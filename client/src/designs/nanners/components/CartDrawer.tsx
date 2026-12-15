import { Link } from 'react-router-dom'
import { useCart } from '../../../shared/cart'
import { formatPrice } from '../../../shared/catalog'
import { useCheckout } from '../../../shared/checkout'
import { useDialog } from '../../../shared/hooks'
import { getFlavour } from '../flavours'
import { Bag } from './Bag'
import { Stepper } from './Stepper'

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
        className={`absolute inset-0 bg-ink/50 transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your stash"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l-2 border-ink bg-paper duration-300 ease-out ${
          isOpen
            ? 'visible translate-x-0 transition-[translate]'
            : 'invisible translate-x-full transition-[translate,visibility]'
        }`}
      >
        <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b-2 border-ink bg-nana px-5">
          <h2 className="font-display text-2xl">Your stash ({count})</h2>
          <button type="button" onClick={close} className="btn btn-paper h-9 px-4">
            Close
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <p className="font-display text-3xl leading-none">Nothing in here. Tragic.</p>
            <Link to="/#flavours" onClick={close} className="btn btn-pink">
              Fix that
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-4 overflow-y-auto p-5">
              {lines.map(({ flavour, qty }) => (
                <li key={flavour.slug} className="flex gap-4 rounded-2xl border-2 border-ink p-3">
                  <div
                    className="grid h-24 w-20 shrink-0 place-items-center rounded-xl border-2 border-ink"
                    style={{ backgroundColor: flavour.color }}
                  >
                    <Bag flavour={flavour} decorative className="h-20" />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <Link
                        to={`/products/${flavour.slug}`}
                        onClick={close}
                        className="font-display text-xl leading-none underline-offset-4 hover:underline"
                      >
                        {flavour.name}
                      </Link>
                      <p className="text-sm font-bold tabular-nums">
                        {formatPrice(flavour.price * qty)}
                      </p>
                    </div>
                    <p className="mt-1 text-xs">
                      {flavour.descriptor} · {flavour.size}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <Stepper
                        size="sm"
                        value={qty}
                        onChange={(next) => setQty(flavour.slug, next)}
                        label={`Quantity of ${flavour.name}`}
                      />
                      <button
                        type="button"
                        onClick={() => remove(flavour.slug)}
                        className="cursor-pointer text-sm font-bold underline underline-offset-4"
                        aria-label={`Remove ${flavour.name} from your stash`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="shrink-0 border-t-2 border-ink p-5">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-bold uppercase">Subtotal</p>
                <p className="font-display text-3xl tabular-nums">{formatPrice(subtotal)}</p>
              </div>
              <p className="mt-1 text-xs">Shipping and taxes calculated at checkout.</p>
              <button
                type="button"
                onClick={checkout}
                disabled={isPending}
                className="btn btn-pink mt-4 w-full"
              >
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
