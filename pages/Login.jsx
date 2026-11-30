import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  // Where to send the user after logging in (defaults to the protected dashboard)
  const redirectTo = location.state?.from || '/dashboard'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  // Already logged in? Skip the form.
  if (isAuthenticated) return <Navigate to={redirectTo} replace />

  function validate() {
    const e = {}
    if (!username.trim()) e.username = 'Username is required.'
    else if (username.trim().length < 3) e.username = 'Username must be at least 3 characters.'
    if (!password) e.password = 'Password is required.'
    else if (password.length < 6) e.password = 'Password must be at least 6 characters.'
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const result = login(username, password)
    if (!result.ok) {
      setErrors({ form: result.error })
      return
    }
    navigate(redirectTo, { replace: true })
  }

  const inputClass = (hasError) =>
    `w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition focus:ring-2 ${
      hasError
        ? 'border-red-400 focus:ring-red-100'
        : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
    }`

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center bg-gradient-to-br from-indigo-50 to-violet-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl ring-1 ring-slate-100">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 font-mono text-white">
            {'</>'}
          </span>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">Welcome back</h1>
          <p className="mt-1 text-sm text-slate-500">Log in to comment and access your dashboard</p>
        </div>

        {errors.form && (
          <div className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
            {errors.form}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div>
            <label htmlFor="username" className="mb-1 block text-sm font-medium text-slate-700">
              Username
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={inputClass(errors.username)}
              placeholder="e.g. demo"
            />
            {errors.username && <p className="mt-1 text-sm text-red-600">{errors.username}</p>}
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass(errors.password)}
                placeholder="••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 text-xs font-medium text-slate-500 hover:text-indigo-600"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Log in
          </button>
        </form>

        <div className="mt-6 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
          <p className="font-semibold text-slate-700">Demo accounts</p>
          <p className="mt-1">
            <code className="rounded bg-white px-1.5 py-0.5 ring-1 ring-slate-200">demo</code> /{' '}
            <code className="rounded bg-white px-1.5 py-0.5 ring-1 ring-slate-200">demo123</code>
          </p>
          <p className="mt-1">
            <code className="rounded bg-white px-1.5 py-0.5 ring-1 ring-slate-200">tanush</code> /{' '}
            <code className="rounded bg-white px-1.5 py-0.5 ring-1 ring-slate-200">react123</code>
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          <Link to="/" className="font-medium text-indigo-600 hover:underline">
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  )
}
