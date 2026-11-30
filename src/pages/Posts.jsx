import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import posts from '../data/posts.js'

const formatDate = (d) => new Date(d + 'T00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

export default function Posts() {
  const categories = ['All', ...new Set(posts.map((p) => p.category))]
  const [active, setActive] = useState('All')
  const [search, setSearch] = useState('')

  const shown = posts
    .filter((p) => active === 'All' || p.category === active)
    .filter((p) => (p.title + p.excerpt).toLowerCase().includes(search.toLowerCase()))
    .slice()
    .reverse()

  return (
    <div className="mx-auto max-w-5xl px-5">
      <PageHeader eyebrow="Blog" title="Notes & write-ups">
        What I&apos;m building, learning, and figuring out — hackathons, cloud, Android, leadership, and the occasional chess tangent.
      </PageHeader>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-lg border px-3.5 py-1.5 text-sm transition ${
                active === c ? 'border-royal bg-royal text-white' : 'border-line bg-surface text-muted hover:text-paper'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search posts..." className="input sm:!w-64" />
      </div>

      <div className="mt-8 space-y-4">
        {shown.map((p) => (
          <Link key={p.id} to={`/blog/${p.id}`} className="card group flex flex-col gap-4 p-6 transition hover:border-royal/50 sm:flex-row sm:items-center">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                <span className="tag">{p.category}</span>
                <span>{formatDate(p.date)}</span>
                <span>· {p.readTime}</span>
              </div>
              <h2 className="mt-3 text-xl font-bold group-hover:text-royal-soft sm:text-2xl">{p.title}</h2>
              <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
            </div>
            <span className="text-sm font-semibold text-royal-soft sm:pl-6">Read →</span>
          </Link>
        ))}
        {shown.length === 0 && <p className="text-muted">No posts match your search.</p>}
      </div>
    </div>
  )
}
