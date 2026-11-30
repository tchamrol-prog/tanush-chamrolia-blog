import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/professional', label: 'Professional' },
  { to: '/academic', label: 'Academic' },
  { to: '/personal', label: 'Personal' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-1.5 text-sm transition ${
    isActive
      ? 'border border-royal/50 bg-surface-2 text-paper shadow-[inset_0_-2px_0_var(--color-royal)]'
      : 'border border-transparent text-muted hover:text-paper'
  }`

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  function handleLogout() {
    logout()
    setOpen(false)
    navigate('/')
  }

  // The right side of the navbar changes based on whether someone is logged in
  const authArea = isAuthenticated ? (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-3">
      <Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2 text-sm text-muted hover:text-paper">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-royal text-xs font-bold text-white">
          {user.username[0].toUpperCase()}
        </span>
        <span>
          Hi, <span className="font-semibold text-paper">{user.username}</span>
        </span>
      </Link>
      <button onClick={handleLogout} className="btn-ghost !px-4 !py-1.5 hover:!border-bad/60 hover:text-bad">
        Logout
      </button>
    </div>
  ) : (
    <Link to="/login" onClick={() => setOpen(false)} className="btn-primary !px-4 !py-1.5">
      Login
    </Link>
  )

  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-ink/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-2.5 font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-royal text-xs font-bold text-white">TC</span>
          <span>Tanush Chamrolia</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-5 lg:flex">
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </div>
          <span className="h-6 w-px bg-line" />
          {authArea}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-paper lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {open ? <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-2 border-t border-line px-5 py-4 lg:hidden">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          <div className="mt-2 border-t border-line pt-4">{authArea}</div>
        </div>
      )}
    </header>
  )
}
