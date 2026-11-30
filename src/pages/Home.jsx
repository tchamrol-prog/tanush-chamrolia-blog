import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import posts from '../data/posts.js'
import { links } from '../data/profile.js'
import photo from '../assets/tanush.jpg'

const stats = [
  { label: 'University', value: 'UNC Charlotte' },
  { label: 'Major', value: 'Computer Science & AI' },
  { label: 'Graduation', value: 'May 2028' },
  { label: 'Recent award', value: '1st Place, AWS Jam' },
]

const explore = [
  { to: '/professional', eyebrow: 'Professional', title: 'Leadership & experience', text: 'Technology Research Club, ACM Tapia 2026, and work experience.' },
  { to: '/academic', eyebrow: 'Academic', title: 'Projects & coursework', text: 'Hackathon and Android projects, classes, skills, and awards.' },
  { to: '/personal', eyebrow: 'Personal', title: 'Outside the classroom', text: 'Chess ratings, the gym, Minecraft, and a Roblox game in progress.' },
  { to: '/blog', eyebrow: 'Blog', title: 'Notes & write-ups', text: 'What I’m building, learning, and figuring out along the way.' },
]

export default function Home() {
  const { user, isAuthenticated } = useAuth()
  const latest = posts.slice(-3).reverse()

  return (
    <div className="mx-auto max-w-6xl px-5">
      {/* Hero */}
      <section className="relative grid items-center gap-12 pb-12 pt-14 md:grid-cols-[1.15fr_1fr] md:pt-20">
        <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-80 w-80 rounded-full bg-royal/20 blur-[120px]" />
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-good shadow-[0_0_10px_var(--color-good)]" />
            Seeking Summer 2027 internships
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {isAuthenticated ? (
              <>
                Welcome back,
                <br />
                <span className="text-royal-soft">{user.username}.</span>
              </>
            ) : (
              <>
                Tanush
                <br />
                <span className="text-royal-soft">Chamrolia</span>
              </>
            )}
          </h1>
          <p className="mt-5 text-lg font-semibold">Computer Science &amp; AI student at UNC Charlotte</p>
          <p className="mt-3 max-w-xl text-muted">
            Welcome to my site and blog. I&apos;m a junior who likes building things people actually use, fast. I&apos;ve
            shipped a hackathon app in 48 hours, I&apos;m building Android apps in Java, and I co-founded UNC Charlotte&apos;s
            first student-led technology research club. Here I write about what I&apos;m building and learning.
          </p>

          {/* Call-to-action buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/blog" className="btn-primary">Explore Blog →</Link>
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn-ghost">My Dashboard</Link>
            ) : (
              <Link to="/login" className="btn-ghost">Login</Link>
            )}
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">LinkedIn ↗</a>
            <a href={links.github} target="_blank" rel="noreferrer" className="btn-ghost">GitHub ↗</a>
          </div>
        </div>

        {/* Photo */}
        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="absolute -inset-3 -z-10 rounded-[28px] bg-gradient-to-br from-royal/50 via-royal/10 to-transparent blur-xl" />
          <div className="overflow-hidden rounded-3xl border border-royal/40 bg-surface p-2">
            <img src={photo} alt="Tanush Chamrolia" className="aspect-[4/5] w-full rounded-2xl object-cover" />
          </div>
          <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-line bg-ink/80 px-3 py-1.5 text-xs backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-good" />
            UNC Charlotte · CS &amp; AI &apos;28
          </span>
        </div>
      </section>

      {/* Quick facts */}
      <section className="card grid grid-cols-2 divide-line overflow-hidden md:grid-cols-4 md:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="border-line p-5 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{s.label}</p>
            <p className="mt-1.5 font-semibold">{s.value}</p>
          </div>
        ))}
      </section>

      {/* Explore */}
      <section className="pt-20">
        <p className="eyebrow">Explore</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {explore.map((e) => (
            <Link key={e.to} to={e.to} className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-royal/50">
              <p className="eyebrow">{e.eyebrow}</p>
              <h3 className="mt-3 text-xl font-bold">{e.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted">{e.text}</p>
              <span className="mt-5 text-sm font-semibold text-royal-soft group-hover:underline">Open page →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest posts */}
      <section className="pt-20">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">From the blog</p>
            <h2 className="mt-2 text-3xl font-bold">Latest posts</h2>
          </div>
          <Link to="/blog" className="text-sm font-semibold text-royal-soft hover:underline">All posts →</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {latest.map((p) => (
            <Link key={p.id} to={`/blog/${p.id}`} className="card group p-6 transition hover:border-royal/50">
              <span className="tag">{p.category}</span>
              <h3 className="mt-4 text-lg font-bold leading-snug group-hover:text-royal-soft">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom call to action */}
      {!isAuthenticated && (
        <section className="pt-20">
          <div className="relative overflow-hidden rounded-3xl border border-royal/40 bg-gradient-to-br from-royal/25 via-surface to-surface px-6 py-12 text-center">
            <h2 className="text-3xl font-bold">Want to join the conversation?</h2>
            <p className="mx-auto mt-3 max-w-md text-muted">Log in to leave comments on my posts and see your own dashboard.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/login" className="btn-primary">Login</Link>
              <Link to="/blog" className="btn-ghost">Explore Blog</Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
