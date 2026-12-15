import { Link } from 'react-router-dom'
import { usePageTitle } from '../../../shared/hooks'

export function NotFound() {
  usePageTitle('Page not found — Peel Good')

  return (
    <section className="wrap flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-semibold tracking-[0.2em] uppercase">404</p>
      <h1 className="mt-4 font-display text-5xl leading-tight text-tomato sm:text-6xl">
        This page wandered off.
      </h1>
      <p className="mt-4 text-lg">No stress. The granola is still where you left it.</p>
      <Link to="/" className="btn mt-8">
        Back to the granola
      </Link>
    </section>
  )
}
