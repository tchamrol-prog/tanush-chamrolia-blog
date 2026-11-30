export default function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="pb-10 pt-14">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
      {children && <p className="mt-4 max-w-2xl text-lg text-muted">{children}</p>}
    </header>
  )
}
