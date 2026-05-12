import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useAuth } from '../../hooks/useAuth'

// Role → home route map
const ROLE_HOME = {
  applicant: '/applicant',
  admin:     '/admin',
  reviewer:  '/reviewer',
  taskforce: '/taskforce',
  finance:   '/finance',
  observer:  '/observer',
  screening: '/screening',
}

// Mock users — replace with real API call later
const MOCK_USERS = [
  { id: 1, name: 'Abebe Bekele',      email: 'applicant@gce.et',   role: 'applicant',  password: 'test1234' },
  { id: 2, name: 'Selamawit Haile',   email: 'admin@gce.et',       role: 'admin',      password: 'test1234' },
  { id: 3, name: 'Dr. Kaleb Mekonnen',email: 'screening@gce.et',   role: 'screening',  password: 'test1234' },
  { id: 4, name: 'Dr. Alemu Gebrewold',email: 'taskforce@gce.et',  role: 'taskforce',  password: 'test1234' },
  { id: 5, name: 'Meron Alemu',       email: 'finance@gce.et',     role: 'finance',    password: 'test1234' },
  { id: 6, name: 'Tigist Worku',      email: 'observer@gce.et',    role: 'observer',   password: 'test1234' },
]

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [form, setForm]     = useState({ email: '', password: '' })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    // Simulate network delay — swap this block for your Axios call later
    await new Promise(r => setTimeout(r, 600))
    const matched = MOCK_USERS.find(
      u => u.email === form.email && u.password === form.password
    )

    if (!matched) {
      setError('Invalid email or password.')
      setLoading(false)
      return
    }

    const { password: _, ...safeUser } = matched
    login(safeUser)
    navigate(ROLE_HOME[safeUser.role] || '/login')
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-6">

        {/* Logo / title */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 text-white text-xl font-bold mb-2">
            GCE
          </div>
          <h1 className="text-2xl font-semibold text-slate-800">Grand Challenges Ethiopia</h1>
          <p className="text-sm text-slate-500">Management System</p>
        </div>

        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Sign in to your account</CardTitle>
            <CardDescription>Enter your credentials to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="space-y-1.5">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                  {error}
                </p>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Signing in…' : 'Sign in'}
              </Button>

            </form>

            <div className="mt-4 text-center text-sm text-slate-500">
              Don't have an account?{' '}
              <Link to="/register" className="text-blue-600 hover:underline font-medium">
                Register as applicant
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Dev helper — remove before production */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 space-y-1">
          <p className="font-medium">Dev quick-login credentials</p>
          {MOCK_USERS.map(u => (
            <p key={u.id}
               className="cursor-pointer hover:text-amber-900"
               onClick={() => setForm({ email: u.email, password: u.password })}>
              {u.role} → {u.email}
            </p>
          ))}
        </div>

      </div>
    </div>
  )
}