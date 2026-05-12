import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Link } from 'react-router-dom'

// Mock data - replace with API calls
const MOCK_STATS = {
  activeCalls: 3,
  totalProposals: 47,
  stage1Pending: 12,
  stage2InReview: 8,
  stage3Pending: 5,
  grantsActive: 15,
  totalDisbursed: 'ETB 12,450,000',
}

const MOCK_RECENT_PROPOSALS = [
  { id: 1, title: 'Low-cost neonatal monitor', applicant: 'Abebe Bekele', stage: 'Stage 1', submitted: '2025-06-10', status: 'pending' },
  { id: 2, title: 'AI-based TB screening', applicant: 'Meron Alemu', stage: 'Stage 2', submitted: '2025-06-08', status: 'reviewing' },
  { id: 3, title: 'Mobile app for nutrition', applicant: 'Dawit Tadesse', stage: 'Stage 1', submitted: '2025-06-05', status: 'passed' },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Overview of the grant management system</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Active Calls', value: MOCK_STATS.activeCalls, color: 'text-blue-600' },
          { label: 'Total Proposals', value: MOCK_STATS.totalProposals, color: 'text-slate-700' },
          { label: 'Pending Stage 1', value: MOCK_STATS.stage1Pending, color: 'text-amber-600' },
          { label: 'Stage 2 Review', value: MOCK_STATS.stage2InReview, color: 'text-purple-600' },
        ].map(stat => (
          <Card key={stat.label} className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className={`text-3xl font-semibold ${stat.color}`}>{stat.value}</p>
              <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Recent proposals */}
        <Card className="shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent proposals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {MOCK_RECENT_PROPOSALS.map(p => (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                  <div>
                    <Link to={`/admin/proposals/${p.id}`} className="text-sm font-medium text-slate-800 hover:text-blue-600">
                      {p.title}
                    </Link>
                    <p className="text-xs text-slate-400 mt-0.5">{p.applicant} · {p.submitted}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{p.stage}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      p.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                      p.status === 'reviewing' ? 'bg-blue-50 text-blue-700' :
                      'bg-green-50 text-green-700'
                    }`}>
                      {p.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Workflow status */}
        <Card className="shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Workflow status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { stage: 'Stage 1 Screening', count: MOCK_STATS.stage1Pending, total: 47, color: 'bg-amber-500' },
                { stage: 'Stage 2 Review', count: MOCK_STATS.stage2InReview, total: 47, color: 'bg-blue-500' },
                { stage: 'Stage 3 Defense', count: MOCK_STATS.stage3Pending, total: 47, color: 'bg-purple-500' },
              ].map(s => (
                <div key={s.stage}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{s.stage}</span>
                    <span className="text-slate-500">{s.count} / {s.total}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className={`${s.color} h-2 rounded-full`} style={{ width: `${(s.count / s.total) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-4">
        <Link to="/admin/calls/new" className="block p-4 bg-white border border-slate-200 rounded-lg hover:border-blue-300 transition-colors">
          <div className="text-2xl mb-1">📢</div>
          <p className="font-medium text-slate-800">Create new call</p>
          <p className="text-xs text-slate-400 mt-1">Launch a new grant competition</p>
        </Link>
        <Link to="/admin/assignments" className="block p-4 bg-white border border-slate-200 rounded-lg hover:border-blue-300 transition-colors">
          <div className="text-2xl mb-1">👥</div>
          <p className="font-medium text-slate-800">Assign reviewers</p>
          <p className="text-xs text-slate-400 mt-1">Manage Stage 1 & 2 assignments</p>
        </Link>
        <Link to="/admin/workflow" className="block p-4 bg-white border border-slate-200 rounded-lg hover:border-blue-300 transition-colors">
          <div className="text-2xl mb-1">⚙️</div>
          <p className="font-medium text-slate-800">Monitor workflow</p>
          <p className="text-xs text-slate-400 mt-1">Track evaluation progress</p>
        </Link>
      </div>
    </div>
  )
}