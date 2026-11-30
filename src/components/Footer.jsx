export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row">
        <p>
          <span className="font-semibold text-slate-700">Byte</span>
          <span className="font-semibold text-indigo-600">Notes</span> · A student tech blog
        </p>
        <p>Built with React, React Router &amp; Tailwind CSS</p>
      </div>
    </footer>
  )
}
