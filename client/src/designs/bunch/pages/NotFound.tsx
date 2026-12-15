import { Link } from 'react-router-dom'
import { usePageTitle } from '../../../shared/hooks'

export function NotFound() {
  usePageTitle('Page not found — Bunch')

  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-serif text-4xl font-light tracking-tight sm:text-5xl">
        Nothing in this bowl.
      </h1>
      <p className="mt-4 text-bark">The page you're after doesn't exist or has moved.</p>
      <Link to="/" className="btn btn-primary mt-8">
        Back to the shop
      </Link>
    </section>
  )
}
