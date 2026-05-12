import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

// Mock data — replace with React Query + API later
const MOCK_STATS = {
  activeCalls: 2,
  myProposals: 1,
  pendingActions: 1,
}

const MOCK_CALLS = [
  {
    id: 1,
    title: '2025 Seed Grant',
    priority: 'Maternal Health, AMR',
    deadline: '2025-08-15',
    type: 'Seed Grant',
    status: 'open',
  },
  {
    id: 2,
    title: '2025 Transition to Scale',
    priority: 'Nutrition, NCD',
    deadline: '2025-09-01',
    type: 'Transition to Scale',
    status: 'open',
  },
]

const MOCK_PROPOSALS = [
  {
    id: 1,
    title: 'Low-cost neonatal monitoring device',
    call: '2025 Seed Grant',
    submittedAt: '2025-06-10',
    status: 'Stage 1 review',
    statusColor: 'amber',
  },
]

const STATUS_COLORS = {
  amber: 'bg-amber-50 text-amber-700 border-amber-200',
  green: 'bg-green-50 text-green-700 border-green-200',
  red:   'bg-red-50   text-red-700   border-red-200',
  blue:  'bg-blue-50  text-blue-700  border-blue-200',
  gray:  'bg-slate-50 text-slate-600 border-slate-200',
}

function daysUntil(dateStr) {
  const diff = new Date(dateStr) - new Date()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export default function ApplicantDashboard() {
  const { user } = useAuth()

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Welcome back, {user?.name?.split(' ')[0]}
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Here's what's happening with your applications.
          </p>
        </div>
        <Link to="/applicant/calls">
          <Button>Browse open calls</Button>
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Open calls',       value: MOCK_STATS.activeCalls,    color: 'text-blue-600' },
          { label: 'My proposals',     value: MOCK_STATS.myProposals,    color: 'text-slate-700' },
          { label: 'Pending actions',  value: MOCK_STATS.pendingActions, color: 'text-amber-600' },
        ].map(s => (
          <Card key={s.label} className="shadow-none">
            <CardContent className="pt-5 pb-4">
              <p className={`text-3xl font-semibold ${s.color}`}>{s.value}</p>
              <p className="text-sm text-slate-500 mt-1">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active calls */}
      <div>
        <h2 className="text-base font-semibold text-slate-700 mb-3">Active calls for proposals</h2>
        <div className="space-y-3">
          {MOCK_CALLS.map(call => {
            const days = daysUntil(call.deadline)
            const urgent = days <= 14
            return (
              <Card key={call.id} className="shadow-none hover:border-blue-200 transition-colors">
                <CardContent className="py-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-medium text-slate-800 text-sm">{call.title}</p>
                      <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full">
                        {call.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">Priority areas: {call.priority}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className={`text-xs font-medium ${urgent ? 'text-red-600' : 'text-slate-500'}`}>
                      {urgent ? `⚠ ${days}d left` : `${days} days left`}
                    </span>
                    <Link to={`/applicant/calls/${call.id}/apply`}>
                      <Button size="sm" variant={urgent ? 'default' : 'outline'}>
                        Apply now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* My proposals */}
      <div>
        <h2 className="text-base font-semibold text-slate-700 mb-3">My proposals</h2>
        {MOCK_PROPOSALS.length === 0 ? (
          <Card className="shadow-none">
            <CardContent className="py-10 text-center text-sm text-slate-400">
              No proposals submitted yet.{' '}
              <Link to="/applicant/calls" className="text-blue-600 hover:underline">Browse open calls</Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {MOCK_PROPOSALS.map(p => (
              <Card key={p.id} className="shadow-none">
                <CardContent className="py-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-medium text-slate-800 text-sm truncate">{p.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {p.call} · Submitted {p.submittedAt}
                    </p>
                  </div>
                  <span className={`text-xs font-medium border px-2.5 py-1 rounded-full flex-shrink-0 ${STATUS_COLORS[p.statusColor]}`}>
                    {p.status}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}