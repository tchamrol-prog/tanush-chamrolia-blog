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
    <section className="mt-16 border-t border-neutral-200 pt-10">
      <h2 className="text-xl font-semibold">Comments ({comments.length})</h2>

      {/* Conditional rendering: only logged-in users get the comment box */}
      {isAuthenticated ? (
        <form onSubmit={handleSubmit} className="mt-6">
          <p className="mb-2 text-sm text-neutral-500">
            Commenting as <span className="font-medium text-neutral-900">{user.username}</span>
          </p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="Write a comment..."
            className="input resize-none"
          />
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          <button type="submit" className="btn mt-3">Post comment</button>
        </form>
      ) : (
        <div className="mt-6 rounded-md border border-neutral-200 bg-neutral-50 p-5 text-sm">
          <p className="text-neutral-700">You need to be logged in to leave a comment.</p>
          <Link to="/login" state={{ from: `/blog/${postId}` }} className="btn mt-3">
            Log in to comment
          </Link>
        </div>
      )}

      <ul className="mt-8 divide-y divide-neutral-200">
        {comments.length === 0 && <li className="text-sm text-neutral-500">No comments yet.</li>}
        {comments.map((c) => (
          <li key={c.id} className="py-4">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm">
                <span className="font-medium">{c.author}</span>{' '}
                <span className="text-neutral-500">· {new Date(c.date).toLocaleDateString()}</span>
              </p>
              {user?.username === c.author && (
                <button type="button" onClick={() => handleDelete(c.id)} className="text-xs text-neutral-500 hover:text-red-600">
                  Delete
                </button>
              )}
            </div>
            <p className="mt-1 break-words text-neutral-700">{c.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
