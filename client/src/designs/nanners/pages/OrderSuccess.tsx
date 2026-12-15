import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../../shared/cart'
import { usePageTitle } from '../../../shared/hooks'

export function OrderSuccess() {
  usePageTitle('Order confirmed — Nanners')
  const { clear } = useCart()

  useEffect(() => clear(), [clear])

  return (
    <section className="wrap flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="sticker rotate-3 bg-pink">Order confirmed</p>
      <h1 className="mt-5 font-display text-6xl leading-[0.95] sm:text-7xl">Granola incoming.</h1>
      <p className="mt-4 text-lg font-medium">Your payment went through. It'll be on its way soon.</p>
      <Link to="/" className="btn btn-ink mt-8">
        Back to the granola
      </Link>
    </section>
  )
}
