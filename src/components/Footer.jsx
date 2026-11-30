import { links } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>© 2026 Tanush Chamrolia · Charlotte, NC</p>
        <div className="flex gap-5">
          <a href={`mailto:${links.email}`} className="hover:text-paper">Email</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="hover:text-paper">LinkedIn</a>
          <a href={links.github} target="_blank" rel="noreferrer" className="hover:text-paper">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
