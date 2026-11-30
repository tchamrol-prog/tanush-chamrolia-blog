import Section from '../components/Section.jsx'
import { chess, interests, links } from '../data/profile.js'

export default function Personal() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-16">
      <h1 className="text-3xl font-bold tracking-tight">Personal</h1>
      <p className="mt-3 text-neutral-600">What I do outside of class and work.</p>

      <Section title="Chess">
        <p className="text-neutral-700">
          Chess is how I unwind and still think hard. I play as{' '}
          <a href={links.chess} target="_blank" rel="noreferrer" className="link">tanudaboss</a> on chess.com.
        </p>
        <div className="mt-5 grid grid-cols-2 border-y border-neutral-200 sm:grid-cols-4">
          {chess.ratings.map((r) => (
            <div key={r.label} className="py-4">
              <p className="text-sm text-neutral-500">{r.label}</p>
              <p className="mt-1 text-2xl font-semibold">{r.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-neutral-500">Ratings as of {chess.updated}.</p>
      </Section>

      <Section title="Interests">
        <div className="space-y-5">
          {interests.map((i) => (
            <div key={i.title}>
              <h3 className="font-semibold">{i.title}</h3>
              <p className="mt-1 text-sm text-neutral-600">{i.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
