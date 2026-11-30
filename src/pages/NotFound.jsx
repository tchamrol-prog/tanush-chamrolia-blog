import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-mono text-6xl font-extrabold text-indigo-600">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <Link to="/" className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white">
        Go home
      </Link>
    </div>
  )
}
