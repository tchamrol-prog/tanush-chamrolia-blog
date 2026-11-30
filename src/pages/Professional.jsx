import PageHeader from '../components/PageHeader.jsx'
import { leadership, conference, jobs, links } from '../data/profile.js'

function Bullets({ items }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((b) => (
        <li key={b} className="flex gap-3 text-sm text-muted">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" />
          {b}
        </li>
      ))}
    </ul>
  )
}

export default function Professional() {
  return (
    <div className="mx-auto max-w-4xl px-5">
      <PageHeader eyebrow="Professional" title="Leadership & experience">
        The organizations I&apos;ve helped build, the events that shaped how I think about tech, and the jobs that taught me to
        show up every day.
      </PageHeader>

      <section>
        <p className="eyebrow">Leadership</p>
        <div className="card mt-4 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">{leadership.role}</h2>
              <p className="mt-1 text-royal-soft">{leadership.org}</p>
            </div>
            <span className="tag">{leadership.dates}</span>
          </div>
          <p className="mt-4 text-muted">{leadership.summary}</p>
          <Bullets items={leadership.bullets} />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-good/15 px-3 py-1 text-xs font-semibold text-good">Active</span>
            <a href={links.club} target="_blank" rel="noreferrer" className="text-sm text-royal-soft hover:underline">
              @techresearchclub on Instagram ↗
            </a>
          </div>
        </div>
      </section>

      <section className="pt-14">
        <p className="eyebrow">Conferences</p>
        <div className="card mt-4 p-6 sm:p-8">
          <h2 className="text-2xl font-bold">{conference.name}</h2>
          <p className="mt-1 text-royal-soft">{conference.meta}</p>
          <p className="mt-4 text-muted">{conference.summary}</p>
          <div className="mt-6 rounded-xl border-l-2 border-royal bg-surface-2 p-5">
            <p className="eyebrow">What I took away</p>
            <p className="mt-2 text-paper/90">{conference.takeaway}</p>
          </div>
          <Bullets items={conference.bullets} />
        </div>
      </section>

      <section className="pt-14">
        <p className="eyebrow">Work experience</p>
        <div className="mt-4 space-y-4">
          {jobs.map((job) => (
            <div key={job.role} className="card p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">{job.role}</h2>
                  <p className="mt-1 text-royal-soft">{job.org}</p>
                </div>
                <span className="tag">{job.dates}</span>
              </div>
              <Bullets items={job.bullets} />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
