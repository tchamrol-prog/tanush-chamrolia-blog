import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-28 text-center">
      <p className="font-mono text-7xl font-bold text-royal-soft">404</p>
      <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted">That page doesn&apos;t exist.</p>
      <Link to="/" className="btn-primary mt-8">Go home</Link>
    </div>
  )
}
