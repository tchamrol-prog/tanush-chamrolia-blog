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

  const fieldClass = (hasError) => `input ${hasError ? '!border-red-500' : ''}`

  return (
    <div className="mx-auto max-w-sm px-5 pt-20">
      <h1 className="text-2xl font-bold tracking-tight">Log in</h1>
      <p className="mt-2 text-sm text-neutral-600">Log in to comment on blog posts.</p>

      {errors.form && (
        <p className="mt-6 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{errors.form}</p>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="username" className="mb-1 block text-sm font-medium">Username</label>
          <input
            id="username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={fieldClass(errors.username)}
          />
          {errors.username && <p className="mt-1 text-sm text-red-600">{errors.username}</p>}
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={fieldClass(errors.password)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3 text-xs text-neutral-500 hover:text-neutral-900"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
        </div>

        <button type="submit" className="btn w-full">Log in</button>
      </form>

      <p className="mt-6 text-sm text-neutral-500">Demo account: demo / demo123</p>
    </div>
  )
}
