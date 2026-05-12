import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const MOCK_COMPLETED_PROPOSALS = [
  { id: 3, title: 'Mobile nutrition app', pi: 'Tigist Worku', institution: 'University of Gondar', submitted: '2025-06-05', screenedDate: '2025-06-12', result: 'passed' },
  { id: 5, title: 'Telemedicine platform', pi: 'Solomon Kebede', institution: 'Jimma University', submitted: '2025-06-03', screenedDate: '2025-06-10', result: 'rejected' },
  { id: 6, title: 'Water purification system', pi: 'Hanna Girma', institution: 'Bahir Dar University', submitted: '2025-06-01', screenedDate: '2025-06-09', result: 'passed' },
]

export default function CompletedScreenings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Completed Screenings</h1>
        <p className="text-slate-500 text-sm mt-1">Stage 1 screening decisions history</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-blue-600">{MOCK_COMPLETED_PROPOSALS.length}</p>
            <p className="text-sm text-slate-500 mt-1">Total screened</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-green-600">
              {MOCK_COMPLETED_PROPOSALS.filter(p => p.result === 'passed').length}
            </p>
            <p className="text-sm text-slate-500 mt-1">Passed to Stage 2</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-red-600">
              {MOCK_COMPLETED_PROPOSALS.filter(p => p.result === 'rejected').length}
            </p>
            <p className="text-sm text-slate-500 mt-1">Rejected</p>
          </CardContent>
        </Card>
      </div>

      {/* Completed list */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Screening History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MOCK_COMPLETED_PROPOSALS.map(proposal => (
              <div key={proposal.id} className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-slate-800">{proposal.title}</h3>
                    <p className="text-sm text-slate-500">PI: {proposal.pi} · {proposal.institution}</p>
                    <p className="text-xs text-slate-400 mt-1">Submitted: {proposal.submitted}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      proposal.result === 'passed' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                    }`}>
                      {proposal.result === 'passed' ? 'Passed to Stage 2' : 'Rejected'}
                    </span>
                    <p className="text-xs text-slate-400 mt-1">Screened: {proposal.screenedDate}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
