import { Link, useParams } from 'react-router-dom'
import posts from '../data/posts.js'
import CommentSection from '../components/CommentSection.jsx'

export default function PostDetail() {
  const { id } = useParams()
  const post = posts.find((p) => p.id === Number(id))

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-5 pt-16">
        <h1 className="text-2xl font-bold">Post not found</h1>
        <Link to="/blog" className="link mt-4 inline-block">← Back to the blog</Link>
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-3xl px-5 pt-12">
      <Link to="/blog" className="text-sm text-neutral-500 hover:text-neutral-900">← Blog</Link>

      <p className="mt-8 text-sm text-neutral-500">
        {new Date(post.date + 'T00:00').toLocaleDateString(undefined, { dateStyle: 'long' })} · {post.readTime}
      </p>
      <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{post.title}</h1>

      <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
        {post.content.map((para, i) => <p key={i}>{para}</p>)}
      </div>

      <CommentSection postId={post.id} />
    </article>
  )
}
