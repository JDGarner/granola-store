import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getCatalogItem } from './catalog'
import type { Slug } from './catalog'

export type CartLine = { slug: Slug; qty: number }

type CartContextValue = {
  lines: CartLine[]
  count: number
  subtotal: number
  isOpen: boolean
  open: () => void
  close: () => void
  add: (slug: Slug, qty?: number) => void
  setQty: (slug: Slug, qty: number) => void
  remove: (slug: Slug) => void
  clear: () => void
}

// Shared by every design, so the bag survives switching between them.
const STORAGE_KEY = 'granola-cart'
export const MAX_QTY = 12
// The server sends customers who back out of payment to /?basket=open
const OPEN_PARAM = 'basket'

const CartContext = createContext<CartContextValue | null>(null)

function loadLines(): CartLine[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (line): line is CartLine =>
        Boolean(getCatalogItem(line?.slug)) && Number.isInteger(line?.qty) && line.qty > 0,
    )
  } catch {
    return []
  }
}

const clamp = (qty: number) => Math.min(MAX_QTY, Math.max(1, qty))

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadLines)
  const [searchParams, setSearchParams] = useSearchParams()
  const [isOpen, setIsOpen] = useState(() => searchParams.has(OPEN_PARAM))

  useEffect(() => {
    if (!searchParams.has(OPEN_PARAM)) return
    setSearchParams(
      (params) => {
        params.delete(OPEN_PARAM)
        return params
      },
      { replace: true },
    )
  }, [searchParams, setSearchParams])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
  }, [lines])

  const add = useCallback((slug: Slug, qty = 1) => {
    setLines((current) => {
      const existing = current.find((line) => line.slug === slug)
      if (!existing) return [...current, { slug, qty: clamp(qty) }]
      return current.map((line) =>
        line.slug === slug ? { ...line, qty: clamp(line.qty + qty) } : line,
      )
    })
    setIsOpen(true)
  }, [])

  const setQty = useCallback((slug: Slug, qty: number) => {
    setLines((current) =>
      current.map((line) => (line.slug === slug ? { ...line, qty: clamp(qty) } : line)),
    )
  }, [])

  const remove = useCallback((slug: Slug) => {
    setLines((current) => current.filter((line) => line.slug !== slug))
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      subtotal: lines.reduce(
        (sum, line) => sum + line.qty * (getCatalogItem(line.slug)?.price ?? 0),
        0,
      ),
      isOpen,
      open,
      close,
      add,
      setQty,
      remove,
      clear,
    }),
    [lines, isOpen, open, close, add, setQty, remove, clear],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
