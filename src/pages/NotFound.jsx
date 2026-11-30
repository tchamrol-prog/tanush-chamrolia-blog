import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-16">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <Link to="/" className="link mt-4 inline-block">Go home</Link>
    </div>
  )
}
