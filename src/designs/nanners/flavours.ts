import { withPresentation } from '../../shared/catalog'

// Placeholder copy. Replace with the real thing.
export const flavours = withPresentation({
  'banana-peanut-butter': {
    name: 'Peanut Butter Split',
    /** How the name breaks across the bag label. */
    label: ['PEANUT BUTTER', 'SPLIT'],
    descriptor: 'Banana + peanut butter',
    tagline: 'Thick, roasty, dangerously snackable.',
    description:
      'Banana and peanut butter doing what they do best, baked onto oats until properly crunchy. A banana split that skipped the sugar.',
    goodWith: 'Cold milk, a big spoon, zero sharing.',
    color: '#8a9bff',
  },
  'banana-almond-butter': {
    name: 'Almond Crush',
    label: ['ALMOND', 'CRUSH'],
    descriptor: 'Banana + almond butter',
    tagline: 'Mellow, toasty, total sweetheart.',
    description:
      'Almond butter keeps things smooth and toasty so the banana can show off. You will have a crush by the second bowl.',
    goodWith: 'Yoghurt, berries, breakfast in bed.',
    color: '#62d9b3',
  },
  'banana-cinnamon': {
    name: 'Banana Bread Riot',
    label: ['BANANA BREAD', 'RIOT'],
    descriptor: 'Banana + cinnamon',
    tagline: 'Warm cinnamon. Very loud crunch.',
    description:
      'Banana and cinnamon baked into oats until the whole kitchen smells like banana bread. All of the cosy, none of the added sugar.',
    goodWith: 'Warm milk, stewed apple, a scoop of ice cream.',
    color: '#ff7da0',
  },
})

export type Flavour = (typeof flavours)[number]

export const getFlavour = (slug: string | undefined) => flavours.find((f) => f.slug === slug)
