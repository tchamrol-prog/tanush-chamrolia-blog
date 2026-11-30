import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/personal', label: 'Personal' },
  { to: '/blog', label: 'Blog' },
]

const linkClass = ({ isActive }) =>
  `text-sm transition-colors ${isActive ? 'text-neutral-900 font-medium' : 'text-neutral-500 hover:text-neutral-900'}`

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="border-b border-neutral-200">
      <nav className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4">
        <Link to="/" className="font-semibold">
          Tanush Chamrolia
        </Link>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}

          {/* Login / Logout changes based on whether a user is logged in */}
          {isAuthenticated ? (
            <div className="flex items-center gap-3 border-l border-neutral-200 pl-5">
              <NavLink to="/dashboard" className={linkClass}>
                {user.username}
              </NavLink>
              <button type="button" onClick={handleLogout} className="btn-outline !px-3 !py-1">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn !px-3 !py-1">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  )
}
