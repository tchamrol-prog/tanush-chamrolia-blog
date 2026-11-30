import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const storageKey = (postId) => `bytenotes-comments-${postId}`

function loadComments(postId) {
  try {
    return JSON.parse(localStorage.getItem(storageKey(postId))) || []
  } catch {
    return []
  }
}

export default function CommentSection({ postId }) {
  const { user, isAuthenticated } = useAuth()
  const [comments, setComments] = useState(() => loadComments(postId))
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  // Reload comments when switching posts
  useEffect(() => {
    setComments(loadComments(postId))
  }, [postId])

  function saveComments(next) {
    setComments(next)
    try {
      localStorage.setItem(storageKey(postId), JSON.stringify(next))
    } catch {
      /* ignore */
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (text.trim().length < 2) {
      setError('Comment must be at least 2 characters.')
      return
    }
    const newComment = {
      id: Date.now(),
      // Name comes from the logged-in user, not a text box
      author: user.username,
      text: text.trim(),
      date: new Date().toISOString(),
    }
    saveComments([newComment, ...comments])
    setText('')
    setError('')
  }

  function handleDelete(id) {
    saveComments(comments.filter((c) => c.id !== id))
  }

  return (
    <section className="mt-12 border-t border-slate-200 pt-8">
      <h2 className="text-2xl font-bold text-slate-900">
        Comments <span className="text-slate-400">({comments.length})</span>
      </h2>

      {/* Conditional rendering: only logged-in users get the comment box */}
      {isAuthenticated ? (
        <form onSubmit={handleSubmit} className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="mb-3 text-sm text-slate-600">
            Commenting as <span className="font-semibold text-indigo-600">{user.username}</span>
          </p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="Share your thoughts..."
            className="w-full resize-none rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Post Comment
            </button>
          </div>
        </form>
      ) : (
        <div className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-dashed border-indigo-300 bg-indigo-50 p-6 text-center">
          <p className="font-medium text-slate-700">🔒 You need to be logged in to leave a comment.</p>
          <Link
            to="/login"
            state={{ from: `/posts/${postId}` }}
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Log in to comment
          </Link>
        </div>
      )}

      <ul className="mt-6 space-y-4">
        {comments.length === 0 && (
          <li className="text-sm text-slate-500">No comments yet. Be the first!</li>
        )}
        {comments.map((c) => (
          <li key={c.id} className="flex gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
              {c.author[0].toUpperCase()}
            </span>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-800">
                  {c.author}{' '}
                  <span className="font-normal text-slate-400">
                    · {new Date(c.date).toLocaleDateString()}
                  </span>
                </p>
                {user?.username === c.author && (
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="text-xs text-slate-400 hover:text-red-600"
                  >
                    Delete
                  </button>
                )}
              </div>
              <p className="mt-1 text-sm text-slate-700">{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
