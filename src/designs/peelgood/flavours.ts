import { withPresentation } from '../../shared/catalog'

// Placeholder copy. Replace with the real thing.
export const flavours = withPresentation({
  'banana-peanut-butter': {
    name: 'Peanut Butter Hug',
    /** How the name breaks across the tub label. */
    label: ['PEANUT BUTTER', 'HUG'],
    descriptor: 'Banana + peanut butter',
    tagline: 'Big, roasty, arms wide open.',
    description:
      'Ripe banana and peanut butter wrapped around toasted oats. The granola version of someone saving you a seat.',
    goodWith: 'Cold milk, thick yoghurt and nowhere to be.',
    color: '#f5b83d',
  },
  'banana-almond-butter': {
    name: 'Almond Daydream',
    label: ['ALMOND', 'DAYDREAM'],
    descriptor: 'Banana + almond butter',
    tagline: 'Soft, toasty, head in the clouds.',
    description:
      'Mellow almond butter and ripe banana, baked until golden. Best eaten slowly while staring out of a window.',
    goodWith: 'Yoghurt and berries, or scattered over porridge.',
    color: '#f7b3c2',
  },
  'banana-cinnamon': {
    name: 'Cinnamon Slow Dance',
    label: ['CINNAMON', 'SLOW DANCE'],
    descriptor: 'Banana + cinnamon',
    tagline: 'Warm spice, taking its sweet time.',
    description:
      'Banana and cinnamon swaying together over toasted oats. Smells like banana bread, crunches like granola.',
    goodWith: 'Warm milk, stewed apple, or a spoonful on ice cream.',
    color: '#f39672',
  },
})

export type Flavour = (typeof flavours)[number]

export const getFlavour = (slug: string | undefined) => flavours.find((f) => f.slug === slug)
