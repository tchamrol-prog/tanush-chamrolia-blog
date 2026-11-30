import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { links } from '../data/profile.js'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard blocked – the email is still visible */
    }
  }

  const rows = [
    { label: 'Email', value: links.email, action: <button onClick={copyEmail} className="btn-ghost !px-3 !py-1 !text-xs">{copied ? 'Copied!' : 'Copy'}</button> },
    { label: 'LinkedIn', value: 'in/tanush-chamrolia', href: links.linkedin },
    { label: 'GitHub', value: 'tanushchamrolia', href: links.github },
    { label: 'Club', value: '@techresearchclub', href: links.club },
    { label: 'Location', value: 'Charlotte, North Carolina' },
  ]

  return (
    <div className="mx-auto max-w-4xl px-5">
      <PageHeader eyebrow="Contact" title="Let's talk">
        I&apos;m looking for Summer 2027 internships in software engineering, cloud, and AI. The best way to reach me is email or LinkedIn.
      </PageHeader>

      <div className="card divide-y divide-line">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-4 px-5 py-5 sm:px-6">
            <p className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:w-28">{r.label}</p>
            <p className="min-w-0 flex-1 truncate font-semibold">{r.value}</p>
            {r.action}
            {r.href && (
              <a href={r.href} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-1 !text-xs">Open ↗</a>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
