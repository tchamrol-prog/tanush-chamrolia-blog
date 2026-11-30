import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import posts from '../data/posts.js'

// Protected page – only reachable when logged in (see ProtectedRoute)
export default function Dashboard() {
  const { user, logout } = useAuth()

  // Count this user's comments across all posts
  const myComments = posts.flatMap((p) => {
    try {
      const list = JSON.parse(localStorage.getItem(`bytenotes-comments-${p.id}`)) || []
      return list.filter((c) => c.author === user.username).map((c) => ({ ...c, post: p }))
    } catch {
      return []
    }
  })

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex flex-col gap-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-8 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-indigo-100">Dashboard</p>
          <h1 className="text-3xl font-extrabold">Hey {user.name || user.username} 👋</h1>
          <p className="mt-1 text-indigo-100">You're logged in as @{user.username}.</p>
        </div>
        <button
          onClick={logout}
          className="rounded-lg bg-white/15 px-5 py-2 font-semibold transition hover:bg-white/25"
        >
          Logout
        </button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <p className="text-sm text-slate-500">Posts available</p>
          <p className="mt-1 text-4xl font-extrabold text-slate-900">{posts.length}</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <p className="text-sm text-slate-500">Your comments</p>
          <p className="mt-1 text-4xl font-extrabold text-indigo-600">{myComments.length}</p>
        </div>
      </div>

      <h2 className="mt-10 text-xl font-bold text-slate-900">Your recent comments</h2>
      {myComments.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-500">
          You haven't commented yet.{' '}
          <Link to="/posts" className="font-medium text-indigo-600 hover:underline">
            Browse the blog →
          </Link>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {myComments.map((c) => (
            <li key={c.id} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
              <p className="text-sm text-slate-700">"{c.text}"</p>
              <Link to={`/posts/${c.post.id}`} className="mt-1 block text-xs font-medium text-indigo-600 hover:underline">
                on {c.post.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
