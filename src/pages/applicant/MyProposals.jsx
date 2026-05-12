import { Card, CardContent } from '@/components/ui/card'
import { Link } from 'react-router-dom'

const MOCK_PROPOSALS = [
  {
    id: 1,
    title: 'Low-cost neonatal monitoring device',
    call: '2025 Seed Grant',
    type: 'Seed Grant',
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

export default function MyProposals() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">My proposals</h1>
        <p className="text-slate-500 text-sm mt-1">Track the status of all your submitted applications.</p>
      </div>

      {MOCK_PROPOSALS.length === 0 ? (
        <Card className="shadow-none">
          <CardContent className="py-16 text-center text-sm text-slate-400">
            You haven't submitted any proposals yet.{' '}
            <Link to="/applicant/calls" className="text-blue-600 hover:underline">
              Browse open calls
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {MOCK_PROPOSALS.map(p => (
            <Card key={p.id} className="shadow-none hover:border-slate-300 transition-colors">
              <CardContent className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-medium text-slate-800 text-sm">{p.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {p.call} · {p.type} · Submitted {p.submittedAt}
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
  )
}