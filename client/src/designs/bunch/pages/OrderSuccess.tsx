import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../../shared/cart'
import { usePageTitle } from '../../../shared/hooks'

export function OrderSuccess() {
  usePageTitle('Order confirmed — Bunch')
  const { clear } = useCart()

  useEffect(() => clear(), [clear])

  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">Order confirmed</p>
      <h1 className="mt-4 font-serif text-4xl font-light tracking-tight sm:text-5xl">
        Thank you for your order.
      </h1>
      <p className="mt-4 text-bark">Your payment went through. It will be on its way soon.</p>
      <Link to="/" className="btn btn-primary mt-8">
        Back to the shop
      </Link>
    </section>
  )
}
