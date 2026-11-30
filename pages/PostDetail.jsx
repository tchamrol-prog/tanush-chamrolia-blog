import { Link, useParams } from 'react-router-dom'
import posts from '../data/posts.js'
import CommentSection from '../components/CommentSection.jsx'

export default function PostDetail() {
  const { id } = useParams()
  const post = posts.find((p) => p.id === Number(id))

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Post not found</h1>
        <Link to="/posts" className="mt-4 inline-block text-indigo-600 hover:underline">
          ← Back to all posts
        </Link>
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link to="/posts" className="text-sm font-medium text-indigo-600 hover:underline">
        ← All posts
      </Link>
      <span className="mt-6 block w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
        {post.category}
      </span>
      <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
        {post.title}
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        By <span className="font-medium text-slate-700">{post.author}</span> ·{' '}
        {new Date(post.date + 'T00:00').toLocaleDateString(undefined, { dateStyle: 'long' })} · {post.readTime}
      </p>

      <div className="mt-8 space-y-5 text-lg leading-relaxed text-slate-700">
        {post.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <CommentSection postId={post.id} />
    </article>
  )
}
