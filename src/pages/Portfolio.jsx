import Section from '../components/Section.jsx'
import { leadership, conference, jobs, projects, coursework, skills, awards, links } from '../data/profile.js'

// One entry in a resume-style list
function Entry({ title, subtitle, dates, children }) {
  return (
    <div className="py-5 first:pt-0">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="font-semibold">{title}</h3>
        {dates && <span className="shrink-0 text-sm text-neutral-500">{dates}</span>}
      </div>
      {subtitle && <p className="text-sm text-neutral-600">{subtitle}</p>}
      {children}
    </div>
  )
}

function Bullets({ items }) {
  return (
    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-700 marker:text-neutral-400">
      {items.map((b) => <li key={b}>{b}</li>)}
    </ul>
  )
}

export default function Portfolio() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-16">
      <h1 className="text-3xl font-bold tracking-tight">Portfolio</h1>
      <p className="mt-3 text-neutral-600">Education, experience, projects, and skills.</p>

      <Section title="Education">
        <Entry title="University of North Carolina at Charlotte" subtitle="B.S. Computer Science, concentration in Artificial Intelligence" dates="Expected May 2028" />
      </Section>

      <Section title="Experience">
        <div className="divide-y divide-neutral-200">
          <Entry title={leadership.role} subtitle={leadership.org} dates={leadership.dates}>
            <Bullets items={leadership.bullets} />
          </Entry>
          {jobs.map((j) => (
            <Entry key={j.role} title={j.role} subtitle={j.org} dates={j.dates}>
              <Bullets items={j.bullets} />
            </Entry>
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <div className="divide-y divide-neutral-200">
          {projects.map((p) => (
            <Entry key={p.name} title={p.name} subtitle={`${p.context} · ${p.badge}`} dates={p.dates}>
              <Bullets items={p.bullets} />
              <p className="mt-2 text-sm text-neutral-500">{p.tech.join(' · ')}</p>
            </Entry>
          ))}
        </div>
        <p className="mt-2 text-sm text-neutral-600">
          Class project code is on{' '}
          <a href={links.github} target="_blank" rel="noreferrer" className="link">GitHub</a>.
        </p>
      </Section>

      <Section title="Conferences">
        <Entry title={conference.name} subtitle="Attendee · Atlanta, GA" dates="2026">
          <Bullets items={conference.bullets} />
        </Entry>
      </Section>

      <Section title="Awards">
        <ul className="space-y-2 text-sm">
          {awards.map((a) => (
            <li key={a.name} className="flex justify-between gap-6">
              <span><span className="font-semibold">{a.place}</span> — {a.name}</span>
              <span className="text-neutral-500">{a.year}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Skills">
        <dl className="space-y-3 text-sm">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
              <dt className="w-52 shrink-0 font-medium">{group}</dt>
              <dd className="text-neutral-600">{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Coursework">
        <ul className="space-y-2 text-sm">
          {coursework.map((c) => (
            <li key={c.name} className="flex justify-between gap-6">
              <span>{c.name}</span>
              <span className="shrink-0 text-neutral-500">{c.status}</span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}
