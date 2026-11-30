import { Link, useParams } from 'react-router-dom'
import posts from '../data/posts.js'
import CommentSection from '../components/CommentSection.jsx'
import photo from '../assets/tanush.jpg'

export default function PostDetail() {
  const { id } = useParams()
  const index = posts.findIndex((p) => p.id === Number(id))
  const post = posts[index]

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="text-3xl font-bold">Post not found</h1>
        <Link to="/blog" className="btn-primary mt-6">← Back to the blog</Link>
      </div>
    )
  }

  const next = posts[index + 1]

  return (
    <article className="mx-auto max-w-3xl px-5 pt-12">
      <Link to="/blog" className="text-sm text-royal-soft hover:underline">← All posts</Link>

      <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-muted">
        <span className="tag">{post.category}</span>
        <span>{new Date(post.date + 'T00:00').toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
        <span>· {post.readTime}</span>
      </div>
      <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{post.title}</h1>

      <div className="mt-6 flex items-center gap-3">
        <img src={photo} alt="" className="h-10 w-10 rounded-full object-cover ring-2 ring-royal/50" />
        <div className="text-sm">
          <p className="font-semibold">Tanush Chamrolia</p>
          <p className="text-muted">CS &amp; AI @ UNC Charlotte</p>
        </div>
      </div>

      <div className="mt-10 space-y-6 text-lg leading-relaxed text-paper/85">
        {post.content.map((para, i) => <p key={i}>{para}</p>)}
      </div>

      {next && (
        <Link to={`/blog/${next.id}`} className="card mt-12 block p-5 transition hover:border-royal/50">
          <p className="eyebrow">Next post</p>
          <p className="mt-1 font-semibold">{next.title} →</p>
        </Link>
      )}

      <CommentSection postId={post.id} />
    </article>
  )
}
