import PageHeader from '../components/PageHeader.jsx'
import { projects, coursework, skills, awards, links } from '../data/profile.js'

export default function Academic() {
  return (
    <div className="mx-auto max-w-5xl px-5">
      <PageHeader eyebrow="Academic" title="Projects & coursework" />

      <section className="card flex flex-wrap items-center justify-between gap-4 p-6 sm:p-8">
        <div>
          <p className="eyebrow">Education</p>
          <h2 className="mt-2 text-2xl font-bold">University of North Carolina at Charlotte</h2>
          <p className="mt-1 text-muted">B.S. Computer Science, concentration in Artificial Intelligence</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Expected graduation</p>
          <p className="mt-1 text-xl font-bold text-royal-soft">May 2028</p>
        </div>
      </section>

      <section className="pt-14">
        <p className="eyebrow">Projects</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <div key={p.name} className="card flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-bold">{p.name}</h3>
                <span className="tag shrink-0">{p.dates}</span>
              </div>
              <p className="mt-1 text-sm text-royal-soft">{p.context}</p>
              <ul className="mt-4 flex-1 space-y-2">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-royal/15 px-3 py-1 text-xs font-semibold text-royal-soft">{p.badge}</span>
                {p.tech.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          Source code for my class projects lives on GitHub, and I add new ones as I build them.{' '}
          <a href={links.github} target="_blank" rel="noreferrer" className="text-royal-soft hover:underline">
            github.com/tanushchamrolia ↗
          </a>
        </p>
      </section>

      <div className="grid gap-10 pt-14 md:grid-cols-2">
        <section>
          <p className="eyebrow">Coursework</p>
          <ul className="card mt-4 divide-y divide-line">
            {coursework.map((c) => (
              <li key={c.name} className="flex items-center justify-between gap-3 px-5 py-4 text-sm">
                <span>{c.name}</span>
                <span className={`shrink-0 text-xs font-semibold ${c.status === 'Completed' ? 'text-good' : 'text-royal-soft'}`}>
                  {c.status}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <p className="eyebrow">Awards</p>
          <div className="mt-4 space-y-4">
            {awards.map((a) => (
              <div key={a.name} className="card flex items-center gap-5 p-5">
                <span className="font-display text-3xl font-extrabold text-royal-soft">{a.place}</span>
                <div>
                  <p className="font-semibold">{a.name}</p>
                  <p className="text-sm text-muted">{a.year}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="pt-14">
        <p className="eyebrow">Skills</p>
        <div className="card mt-4 divide-y divide-line">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
              <p className="w-56 shrink-0 text-sm font-semibold">{group}</p>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => <span key={s} className="tag">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
