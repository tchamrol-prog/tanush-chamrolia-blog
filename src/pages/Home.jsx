import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Section from '../components/Section.jsx'
import posts from '../data/posts.js'
import { links } from '../data/profile.js'
import photo from '../assets/tanush.jpg'

const formatDate = (d) => new Date(d + 'T00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

export default function Home() {
  const { user, isAuthenticated } = useAuth()
  const latest = posts.slice(-3).reverse()

  const contact = [
    { label: 'Email', value: links.email, href: `mailto:${links.email}` },
    { label: 'LinkedIn', value: 'in/tanush-chamrolia', href: links.linkedin },
    { label: 'GitHub', value: 'tanushchamrolia', href: links.github },
    { label: 'Location', value: 'Charlotte, NC' },
  ]

  return (
    <div className="mx-auto max-w-3xl px-5">
      {/* Intro */}
      <section className="pt-16">
        <img src={photo} alt="Tanush Chamrolia" className="h-24 w-24 rounded-full object-cover" />
        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
          {isAuthenticated ? `Welcome back, ${user.username}` : 'Hi, I’m Tanush'}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-neutral-600">
          I’m a Computer Science &amp; AI student at UNC Charlotte (class of 2028). Welcome to my portfolio and blog,
          where I share the projects I’m working on and what I’m learning along the way.
        </p>
        <p className="mt-3 text-neutral-600">Currently looking for Summer 2027 internships in software engineering, cloud, and AI.</p>

        {/* Call-to-action buttons */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/blog" className="btn">Explore Blog</Link>
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn-outline">Dashboard</Link>
          ) : (
            <Link to="/login" className="btn-outline">Login</Link>
          )}
        </div>
      </section>

      {/* Recent posts */}
      <Section title="Recent posts">
        <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
          {latest.map((p) => (
            <li key={p.id}>
              <Link to={`/blog/${p.id}`} className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="font-medium group-hover:underline">{p.title}</span>
                <span className="shrink-0 text-sm text-neutral-500">{formatDate(p.date)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/blog" className="link mt-4 inline-block text-sm">All posts →</Link>
      </Section>

      {/* Contact */}
      <Section title="Contact">
        <dl className="divide-y divide-neutral-200 border-y border-neutral-200">
          {contact.map((c) => (
            <div key={c.label} className="flex gap-4 py-3 text-sm">
              <dt className="w-24 shrink-0 text-neutral-500">{c.label}</dt>
              <dd className="min-w-0 break-words">
                {c.href ? (
                  <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="link">
                    {c.value}
                  </a>
                ) : (
                  c.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  )
}
