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

  const fieldClass = (hasError) => `input ${hasError ? '!border-bad focus:!ring-bad/25' : ''}`

  return (
    <div className="relative flex min-h-[calc(100vh-9rem)] items-center justify-center px-5 py-14">
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-royal/25 blur-[120px]" />
      <div className="card w-full max-w-md p-8 shadow-2xl">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-royal font-bold text-white">TC</span>
          <h1 className="mt-4 text-3xl font-extrabold">Welcome back</h1>
          <p className="mt-1 text-sm text-muted">Log in to comment on posts and open your dashboard</p>
        </div>

        {errors.form && (
          <div className="mt-6 rounded-lg border border-bad/40 bg-bad/10 px-4 py-3 text-sm text-bad">{errors.form}</div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div>
            <label htmlFor="username" className="mb-1.5 block text-sm font-medium">Username</label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={fieldClass(errors.username)}
              placeholder="e.g. demo"
            />
            {errors.username && <p className="mt-1 text-sm text-bad">{errors.username}</p>}
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium">Password</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={fieldClass(errors.password)}
                placeholder="••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 text-xs font-medium text-muted hover:text-royal-soft"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-sm text-bad">{errors.password}</p>}
          </div>

          <button type="submit" className="btn-primary w-full">Log in</button>
        </form>

        <div className="mt-6 rounded-xl border border-line bg-surface-2 p-4 text-sm text-muted">
          <p className="font-semibold text-paper">Demo accounts</p>
          <p className="mt-2"><code className="tag">demo</code> / <code className="tag">demo123</code></p>
          <p className="mt-2"><code className="tag">tanush</code> / <code className="tag">react123</code></p>
        </div>

        <p className="mt-6 text-center text-sm">
          <Link to="/" className="text-royal-soft hover:underline">← Back to home</Link>
        </p>
      </div>
    </div>
  )
}
