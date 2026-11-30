import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import posts from '../data/posts.js'

const features = [
  {
    icon: '⚛️',
    title: 'Learn React by example',
    text: 'Short, practical posts on hooks, context, routing and more — written by students, for students.',
  },
  {
    icon: '💬',
    title: 'Join the conversation',
    text: 'Log in to leave comments, ask questions, and share what you figured out.',
  },
  {
    icon: '🚀',
    title: 'Ship real projects',
    text: 'From Tailwind styling to deploying on Vercel, follow along and build something you can show off.',
  },
]

export default function Home() {
  const { user, isAuthenticated } = useAuth()
  const latest = posts.slice(-3).reverse()

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-violet-400/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              A student tech blog
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {isAuthenticated ? (
                <>Welcome back, {user.username}!</>
              ) : (
                <>
                  Code, learn, <span className="text-amber-300">share.</span>
                </>
              )}
            </h1>
            <p className="mt-5 max-w-lg text-lg text-indigo-100">
              Byte Notes is where we break down web development one bite-sized post at a time —
              React, CSS, deployment, and everything in between.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/posts"
                className="rounded-xl bg-white px-6 py-3 text-center font-semibold text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Explore Blog →
              </Link>
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="rounded-xl border-2 border-white/60 px-6 py-3 text-center font-semibold transition hover:bg-white/10"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="rounded-xl border-2 border-white/60 px-6 py-3 text-center font-semibold transition hover:bg-white/10"
                >
                  Login
                </Link>
              )}
            </div>
          </div>

          {/* Decorative code card */}
          <div className="hidden md:block">
            <div className="rotate-1 rounded-2xl bg-slate-900/90 p-6 font-mono text-sm shadow-2xl ring-1 ring-white/10">
              <div className="mb-4 flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <pre className="leading-relaxed text-slate-300">
{`const { user } = useAuth()

return user
  ? <CommentBox author={user.username} />
  : <p>Log in to comment</p>`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-slate-900">Why read Byte Notes?</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
                {f.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest posts */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-bold text-slate-900">Latest posts</h2>
            <Link to="/posts" className="text-sm font-semibold text-indigo-600 hover:underline">
              View all →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {latest.map((p) => (
              <Link
                key={p.id}
                to={`/posts/${p.id}`}
                className="group rounded-2xl border border-slate-200 p-6 transition hover:border-indigo-300 hover:shadow-md"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                  {p.category}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-slate-900 group-hover:text-indigo-700">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      {!isAuthenticated && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-col items-center gap-4 rounded-3xl bg-slate-900 px-6 py-12 text-center text-white">
            <h2 className="text-2xl font-bold sm:text-3xl">Ready to join the discussion?</h2>
            <p className="max-w-md text-slate-300">Log in to comment on posts and access your dashboard.</p>
            <Link
              to="/login"
              className="rounded-xl bg-amber-400 px-6 py-3 font-semibold text-slate-900 transition hover:bg-amber-300"
            >
              Login now
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}
