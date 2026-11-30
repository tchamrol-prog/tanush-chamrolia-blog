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
    <div className="mx-auto max-w-3xl px-5 pt-16">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <p className="mt-3 text-neutral-600">
        You’re logged in as <span className="font-medium text-neutral-900">{user.username}</span>.
      </p>
      <button type="button" onClick={logout} className="btn-outline mt-6">Logout</button>

      <section className="mt-14">
        <h2 className="label">Your comments ({myComments.length})</h2>
        {myComments.length === 0 ? (
          <p className="mt-4 text-neutral-600">
            You haven’t commented yet. <Link to="/blog" className="link">Read the blog</Link>
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
            {myComments.map((c) => (
              <li key={c.id} className="py-4">
                <p className="text-neutral-700">{c.text}</p>
                <Link to={`/blog/${c.post.id}`} className="mt-1 inline-block text-sm text-neutral-500 hover:text-neutral-900">
                  on “{c.post.title}”
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
