import { useState } from 'react'
import { Link } from 'react-router-dom'
import posts from '../data/posts.js'

export default function Posts() {
  const categories = ['All', ...new Set(posts.map((p) => p.category))]
  const [active, setActive] = useState('All')
  const [search, setSearch] = useState('')

  const shown = posts
    .filter((p) => active === 'All' || p.category === active)
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .slice()
    .reverse()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">The Blog</h1>
      <p className="mt-2 text-slate-600">Bite-sized posts on React, CSS, and shipping web apps.</p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                active === c
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-indigo-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search posts..."
          className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-64"
        />
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Link
            key={p.id}
            to={`/posts/${p.id}`}
            className="group flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              {p.category}
            </span>
            <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-indigo-700">{p.title}</h2>
            <p className="mt-2 flex-1 text-sm text-slate-600">{p.excerpt}</p>
            <p className="mt-4 text-xs text-slate-400">
              {p.author} · {new Date(p.date + 'T00:00').toLocaleDateString()} · {p.readTime}
            </p>
          </Link>
        ))}
        {shown.length === 0 && <p className="text-slate-500">No posts match your search.</p>}
      </div>
    </div>
  )
}
