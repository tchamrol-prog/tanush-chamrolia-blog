import PageHeader from '../components/PageHeader.jsx'
import { chess, interests, links } from '../data/profile.js'

export default function Personal() {
  return (
    <div className="mx-auto max-w-5xl px-5">
      <PageHeader eyebrow="Personal" title="Outside the classroom">
        What keeps me sharp, healthy, and having fun when I&apos;m not in class or at work.
      </PageHeader>

      <section className="card p-6 sm:p-8">
        <p className="eyebrow">Chess</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-bold">Chess.com ratings</h2>
          <a href={links.chess} target="_blank" rel="noreferrer" className="text-sm text-royal-soft hover:underline">
            tanudaboss on chess.com ↗
          </a>
        </div>
        <p className="mt-3 max-w-2xl text-muted">
          Chess is how I unwind and still think hard. Planning moves ahead and learning from every loss feels a lot like debugging.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {chess.ratings.map((r) => {
            const up = r.change.startsWith('+')
            return (
              <div key={r.label} className="rounded-xl border border-line bg-surface-2 p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{r.label}</p>
                <p className="mt-1 font-display text-3xl font-extrabold">{r.value}</p>
                <p className={`mt-1 text-sm font-semibold ${up ? 'text-good' : 'text-bad'}`}>
                  {up ? '▲' : '▼'} {r.change}
                </p>
              </div>
            )
          })}
        </div>
        <p className="mt-4 text-xs text-muted">Updated {chess.updated}. Arrows show recent rating change on chess.com.</p>
      </section>

      <section className="pt-14">
        <p className="eyebrow">Interests</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {interests.map((i) => (
            <div key={i.title} className="card p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold">{i.title}</h3>
                {i.badge && <span className="rounded-full bg-royal/15 px-3 py-1 text-xs font-semibold text-royal-soft">{i.badge}</span>}
              </div>
              <p className="mt-2 text-sm text-muted">{i.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
