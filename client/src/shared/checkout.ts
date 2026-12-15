import { useState } from 'react'
import { useCart } from './cart'

const API_URL = import.meta.env.VITE_API_URL

/**
 * Sends the basket to the server and redirects to the payment page it returns.
 * Only slugs and quantities are sent: the server prices the order itself.
 */
export function useCheckout() {
  const { lines } = useCart()
  const [isPending, setIsPending] = useState(false)
  const [failed, setFailed] = useState(false)

  async function checkout() {
    setIsPending(true)
    setFailed(false)
    try {
      const response = await fetch(`${API_URL}/v1/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: lines.map(({ slug, qty }) => ({ slug, quantity: qty })) }),
      })
      if (!response.ok) throw new Error(`Checkout request failed with status ${response.status}`)

      const { url } = await response.json()
      window.location.assign(url)
    } catch (error) {
      console.error(error)
      setFailed(true)
    } finally {
      setIsPending(false)
    }
  }

  return { checkout, isPending, failed }
}
