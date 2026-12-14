// The facts about what is sold. Every design shares these and adds its own
// names, copy and colours on top. Prices and ingredients are placeholders.

export type Slug = 'banana-peanut-butter' | 'banana-almond-butter' | 'banana-cinnamon'

export type CatalogItem = {
  slug: Slug
  price: number
  size: string
  ingredients: string[]
  contains: string
}

export const catalog: CatalogItem[] = [
  {
    slug: 'banana-peanut-butter',
    price: 14,
    size: '400g',
    ingredients: ['Rolled oats', 'Ripe banana', 'Peanut butter (100% peanuts)', 'Sea salt'],
    contains: 'Peanuts, oats (gluten).',
  },
  {
    slug: 'banana-almond-butter',
    price: 14,
    size: '400g',
    ingredients: ['Rolled oats', 'Ripe banana', 'Almond butter (100% almonds)', 'Sea salt'],
    contains: 'Almonds (tree nuts), oats (gluten).',
  },
  {
    slug: 'banana-cinnamon',
    price: 14,
    size: '400g',
    ingredients: ['Rolled oats', 'Ripe banana', 'Cinnamon', 'Sea salt'],
    contains: 'Oats (gluten).',
  },
]

export const getCatalogItem = (slug: string) => catalog.find((item) => item.slug === slug)

export const formatPrice = (amount: number) => `$${amount.toFixed(2)}`

/** Joins the shared facts with a design's own presentation of each flavour. */
export function withPresentation<T>(presentation: Record<Slug, T>): (CatalogItem & T)[] {
  return catalog.map((item) => ({ ...item, ...presentation[item.slug] }))
}
