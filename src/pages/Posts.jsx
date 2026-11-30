import { Link } from 'react-router-dom'
import posts from '../data/posts.js'

const formatDate = (d) => new Date(d + 'T00:00').toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })

export default function Posts() {
  const sorted = posts.slice().reverse()

  return (
    <div className="mx-auto max-w-3xl px-5 pt-16">
      <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
      <p className="mt-3 text-neutral-600">Notes on what I’m building and learning.</p>

      <ul className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
        {sorted.map((p) => (
          <li key={p.id}>
            <Link to={`/blog/${p.id}`} className="group block py-6">
              <p className="text-sm text-neutral-500">
                {formatDate(p.date)} · {p.category}
              </p>
              <h2 className="mt-1 text-xl font-semibold group-hover:underline">{p.title}</h2>
              <p className="mt-2 text-neutral-600">{p.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
