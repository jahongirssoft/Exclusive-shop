import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1170px] px-4 py-24 text-center">
      <h1 className="mb-4 text-5xl font-semibold text-dark">404</h1>
      <p className="mb-8 text-muted">
        Your visited page is not found. You may go back to the home page.
      </p>
      <Link
        to="/"
        className="inline-block rounded bg-primary px-8 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
      >
        Back to home page
      </Link>
    </section>
  )
}
