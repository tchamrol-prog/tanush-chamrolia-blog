import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:text-indigo-600'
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

  // Login / Logout area changes depending on whether a user is logged in
  const authArea = isAuthenticated ? (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
      <span className="flex items-center gap-2 text-sm text-slate-600">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
          {user.username[0].toUpperCase()}
        </span>
        Hi, <span className="font-semibold text-slate-800">{user.username}</span>
      </span>
      <button
        onClick={handleLogout}
        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
      >
        Logout
      </button>
    </div>
  ) : (
    <Link
      to="/login"
      onClick={() => setOpen(false)}
      className="rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
    >
      Login
    </Link>
  )

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-mono text-sm text-white">
            {'</>'}
          </span>
          <span>
            Byte<span className="text-indigo-600">Notes</span>
          </span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden items-center gap-6 sm:flex">
          <div className="flex items-center gap-1">
            <NavLink to="/" end className={linkClass}>Home</NavLink>
            <NavLink to="/posts" className={linkClass}>Blog</NavLink>
            {isAuthenticated && (
              <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
            )}
          </div>
          {authArea}
        </div>

        {/* Mobile menu button */}
        <button
          className="rounded-md p-2 text-slate-600 hover:bg-slate-100 sm:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 sm:hidden">
          <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/posts" className={linkClass} onClick={() => setOpen(false)}>Blog</NavLink>
          {isAuthenticated && (
            <NavLink to="/dashboard" className={linkClass} onClick={() => setOpen(false)}>
              Dashboard
            </NavLink>
          )}
          {authArea}
        </div>
      )}
    </header>
  )
}
