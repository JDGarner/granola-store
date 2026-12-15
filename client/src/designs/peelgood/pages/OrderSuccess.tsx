import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../../shared/cart'
import { usePageTitle } from '../../../shared/hooks'

export function OrderSuccess() {
  usePageTitle('Order confirmed — Peel Good')
  const { clear } = useCart()

  useEffect(() => clear(), [clear])

  return (
    <section className="wrap flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-semibold tracking-[0.2em] uppercase">Order confirmed</p>
      <h1 className="mt-4 font-display text-5xl leading-tight text-tomato sm:text-6xl">
        You're all set.
      </h1>
      <p className="mt-4 text-lg">Your payment went through. The granola will be on its way soon.</p>
      <Link to="/" className="btn mt-8">
        Back to the granola
      </Link>
    </section>
  )
}
