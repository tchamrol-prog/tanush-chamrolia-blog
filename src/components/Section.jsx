// A titled section used across pages
export default function Section({ title, children }) {
  return (
    <section className="mt-14">
      <h2 className="label">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}
