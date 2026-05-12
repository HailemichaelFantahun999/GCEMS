import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const MOCK_COMPLETED_REVIEWS = [
  { id: 10, title: 'Low-cost neonatal monitor', pi: 'Abebe Bekele', institution: 'Addis Ababa University', stage: 'Stage 2', score: 85, result: 'passed', reviewedDate: '2025-06-10' },
  { id: 11, title: 'Portable malaria diagnostic', pi: 'Solomon Kebede', institution: 'Jimma University', stage: 'Stage 2', score: 42, result: 'rejected', reviewedDate: '2025-06-08' },
  { id: 12, title: 'AI-powered health chatbot', pi: 'Hanna Girma', institution: 'Bahir Dar University', stage: 'Stage 3', score: 78, result: 'passed', reviewedDate: '2025-06-05' },
]

export default function TaskforceCompleted() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Completed Reviews</h1>
        <p className="text-slate-500 text-sm mt-1">Stage 2 & 3 evaluation history</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-blue-600">{MOCK_COMPLETED_REVIEWS.length}</p>
            <p className="text-sm text-slate-500 mt-1">Total reviewed</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-green-600">
              {MOCK_COMPLETED_REVIEWS.filter(p => p.result === 'passed').length}
            </p>
            <p className="text-sm text-slate-500 mt-1">Passed</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-red-600">
              {MOCK_COMPLETED_REVIEWS.filter(p => p.result === 'rejected').length}
            </p>
            <p className="text-sm text-slate-500 mt-1">Rejected</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-indigo-600">
              {Math.round(MOCK_COMPLETED_REVIEWS.reduce((sum, p) => sum + p.score, 0) / MOCK_COMPLETED_REVIEWS.length)}
            </p>
            <p className="text-sm text-slate-500 mt-1">Avg score</p>
          </CardContent>
        </Card>
      </div>

      {/* Completed reviews list */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Review History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MOCK_COMPLETED_REVIEWS.map(proposal => (
              <div key={proposal.id} className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-slate-800">{proposal.title}</h3>
                    <p className="text-sm text-slate-500">PI: {proposal.pi} · {proposal.institution}</p>
                    <p className="text-xs text-slate-400 mt-1">Reviewed: {proposal.reviewedDate}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700">
                      {proposal.stage}
                    </span>
                    <p className="text-lg font-semibold mt-2">{proposal.score}/100</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      proposal.result === 'passed' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                    }`}>
                      {proposal.result === 'passed' ? 'Passed' : 'Rejected'}
                    </span>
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
