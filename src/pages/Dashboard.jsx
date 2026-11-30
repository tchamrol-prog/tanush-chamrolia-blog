import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import posts from '../data/posts.js'

// Protected page – only reachable when logged in (see ProtectedRoute)
export default function Dashboard() {
  const { user, logout } = useAuth()

  // Find this user's comments across every post
  const myComments = posts.flatMap((p) => {
    try {
      const list = JSON.parse(localStorage.getItem(`tc-comments-${p.id}`)) || []
      return list.filter((c) => c.author === user.username).map((c) => ({ ...c, post: p }))
    } catch {
      return []
    }
  })

  return (
    <div className="mx-auto max-w-4xl px-5 pt-14">
      <div className="relative overflow-hidden rounded-3xl border border-royal/40 bg-gradient-to-br from-royal/30 via-surface to-surface p-8">
        <p className="eyebrow">Dashboard</p>
        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl font-extrabold">Hey {user.name || user.username} 👋</h1>
            <p className="mt-1 text-muted">You&apos;re logged in as @{user.username}. You can comment on any blog post.</p>
          </div>
          <button onClick={logout} className="btn-ghost hover:!border-bad/60 hover:text-bad">Logout</button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="card p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Posts to read</p>
          <p className="mt-1 font-display text-4xl font-extrabold">{posts.length}</p>
        </div>
        <div className="card p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Your comments</p>
          <p className="mt-1 font-display text-4xl font-extrabold text-royal-soft">{myComments.length}</p>
        </div>
      </div>

      <h2 className="mt-12 text-2xl font-bold">Your recent comments</h2>
      {myComments.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-line p-8 text-center text-muted">
          You haven&apos;t commented yet.{' '}
          <Link to="/blog" className="font-semibold text-royal-soft hover:underline">Browse the blog →</Link>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {myComments.map((c) => (
            <li key={c.id} className="card p-4">
              <p className="text-sm">&ldquo;{c.text}&rdquo;</p>
              <Link to={`/blog/${c.post.id}`} className="mt-1 block text-xs font-semibold text-royal-soft hover:underline">
                on {c.post.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
