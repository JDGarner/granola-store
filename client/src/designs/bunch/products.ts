import { withPresentation } from '../../shared/catalog'

// Placeholder copy. Replace with the real thing.
export const products = withPresentation({
  'banana-peanut-butter': {
    name: 'Banana & Peanut Butter',
    /** The part of the name after "Banana &", used on the pouch label. */
    partner: 'Peanut Butter',
    tagline: 'Rich, roasty and deeply nutty.',
    description:
      'Ripe banana folded through toasted oats and proper peanut butter. It tastes like the best bit of a peanut butter and banana sandwich, with crunch.',
    goodWith: 'Cold milk, thick yoghurt, or straight from the bag.',
    colors: { pouch: '#c98b47', tint: '#f1dfc4' },
  },
  'banana-almond-butter': {
    name: 'Banana & Almond Butter',
    partner: 'Almond Butter',
    tagline: 'Mellow, toasty and a little buttery.',
    description:
      'A softer, rounder take. Almond butter gives the oats a gentle toasted flavour that lets the banana come through first.',
    goodWith: 'Yoghurt and berries, or scattered over porridge.',
    colors: { pouch: '#8f9a78', tint: '#e4e7d7' },
  },
  'banana-cinnamon': {
    name: 'Banana & Cinnamon',
    partner: 'Cinnamon',
    tagline: 'Warm spice, soft sweetness.',
    description:
      'The simplest of the three. Banana and cinnamon baked into the oats until the kitchen smells like banana bread.',
    goodWith: 'Warm milk, stewed apple, or a spoonful on ice cream.',
    colors: { pouch: '#a9502f', tint: '#f0d6c8' },
  },
})

export type Product = (typeof products)[number]

export const getProduct = (slug: string | undefined) => products.find((p) => p.slug === slug)
