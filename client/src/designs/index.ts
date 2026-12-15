import { lazy } from 'react'

// Each design is a self-contained folder: its own App, pages, components,
// copy and stylesheet. Only the active one is downloaded.
//
// - Switch the default: change DEFAULT_DESIGN.
// - Preview another: use the switcher in the corner, or add ?design=<id> to the URL.
// - Remove a design: delete its folder and its line below.
// - Ship one design: also delete DesignSwitcher.tsx and its use in main.tsx.

export const designs = {
  bunch: { label: 'Bunch · warm and natural', App: lazy(() => import('./bunch/App')) },
  nanners: { label: 'Nanners · loud and punchy', App: lazy(() => import('./nanners/App')) },
  peelgood: { label: 'Peel Good · groovy retro', App: lazy(() => import('./peelgood/App')) },
}

export type DesignId = keyof typeof designs

export const DEFAULT_DESIGN: DesignId = 'peelgood'

const STORAGE_KEY = 'granola-design'

const isDesignId = (value: string | null): value is DesignId =>
  value !== null && value in designs

export function getActiveDesign(): DesignId {
  const fromUrl = new URLSearchParams(window.location.search).get('design')
  if (isDesignId(fromUrl)) {
    localStorage.setItem(STORAGE_KEY, fromUrl)
    return fromUrl
  }
  const stored = localStorage.getItem(STORAGE_KEY)
  return isDesignId(stored) ? stored : DEFAULT_DESIGN
}

export function switchDesign(id: DesignId) {
  localStorage.setItem(STORAGE_KEY, id)
  const url = new URL(window.location.href)
  url.searchParams.delete('design')
  window.history.replaceState(null, '', url)
  window.location.reload()
}
