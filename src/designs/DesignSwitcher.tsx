import type { CSSProperties } from 'react'
import { designs, switchDesign } from './index'
import type { DesignId } from './index'

// Prototype-only control for comparing designs. Styled inline so it does not
// depend on any design's stylesheet.

const wrapper: CSSProperties = {
  position: 'fixed',
  right: 16,
  bottom: 16,
  // Above page content, below each design's bag drawer.
  zIndex: 35,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '6px 6px 6px 12px',
  borderRadius: 999,
  background: '#111',
  color: '#fff',
  font: '500 12px/1 system-ui, sans-serif',
  boxShadow: '0 6px 20px rgb(0 0 0 / 0.25)',
}

const select: CSSProperties = {
  font: 'inherit',
  color: '#111',
  background: '#fff',
  border: 0,
  borderRadius: 999,
  padding: '6px 8px',
  cursor: 'pointer',
}

export function DesignSwitcher({ active }: { active: DesignId }) {
  return (
    <label style={wrapper}>
      Design
      <select
        style={select}
        value={active}
        onChange={(event) => switchDesign(event.target.value as DesignId)}
      >
        {Object.entries(designs).map(([id, design]) => (
          <option key={id} value={id}>
            {design.label}
          </option>
        ))}
      </select>
    </label>
  )
}
