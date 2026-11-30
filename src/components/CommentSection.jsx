import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const storageKey = (postId) => `tc-comments-${postId}`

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
    <section className="mt-14 border-t border-line pt-10">
      <h2 className="text-2xl font-bold">
        Comments <span className="text-muted">({comments.length})</span>
      </h2>

      {/* Conditional rendering: only logged-in users get the comment box */}
      {isAuthenticated ? (
        <form onSubmit={handleSubmit} className="card mt-6 p-5">
          <p className="mb-3 text-sm text-muted">
            Commenting as <span className="font-semibold text-royal-soft">{user.username}</span>
          </p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="Share your thoughts..."
            className="input resize-none"
          />
          {error && <p className="mt-2 text-sm text-bad">{error}</p>}
          <div className="mt-3 flex justify-end">
            <button type="submit" className="btn-primary">Post Comment</button>
          </div>
        </form>
      ) : (
        <div className="mt-6 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-royal/50 bg-royal/10 p-8 text-center">
          <p className="font-medium">🔒 You need to be logged in to leave a comment.</p>
          <Link to="/login" state={{ from: `/blog/${postId}` }} className="btn-primary">
            Log in to comment
          </Link>
        </div>
      )}

      <ul className="mt-6 space-y-3">
        {comments.length === 0 && <li className="text-sm text-muted">No comments yet. Be the first!</li>}
        {comments.map((c) => (
          <li key={c.id} className="card flex gap-3 p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-royal/20 font-bold text-royal-soft">
              {c.author[0].toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold">
                  {c.author} <span className="font-normal text-muted">· {new Date(c.date).toLocaleDateString()}</span>
                </p>
                {user?.username === c.author && (
                  <button onClick={() => handleDelete(c.id)} className="text-xs text-muted hover:text-bad">Delete</button>
                )}
              </div>
              <p className="mt-1 break-words text-sm text-paper/85">{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
