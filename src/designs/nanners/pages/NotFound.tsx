import { Link } from 'react-router-dom'
import { usePageTitle } from '../../../shared/hooks'

export function NotFound() {
  usePageTitle('Page not found — Nanners')

  return (
    <section className="wrap flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="sticker rotate-3 bg-pink">404</p>
      <h1 className="mt-5 font-display text-6xl leading-[0.95] sm:text-7xl">Well, this is bananas.</h1>
      <p className="mt-4 text-lg font-medium">That page slipped away. Probably on a peel.</p>
      <Link to="/" className="btn btn-ink mt-8">
        Back to the granola
      </Link>
    </section>
  )
}
