import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const MOCK_FINAL_RANKINGS = [
  { rank: 1, title: 'Low-cost neonatal monitoring device', pi: 'Abebe Bekele', score: 92, status: 'recommended' },
  { rank: 2, title: 'AI-based TB screening', pi: 'Meron Alemu', score: 88, status: 'recommended' },
  { rank: 3, title: 'Mobile nutrition app', pi: 'Tigist Worku', score: 85, status: 'recommended' },
  { rank: 4, title: 'Portable malaria diagnostic', pi: 'Dawit Tadesse', score: 67, status: 'reserve' },
]

export default function ObserverDashboard() {
  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Observer dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Read-only access to final reports and rankings</p>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-blue-600">47</p>
              <p className="text-sm text-slate-500 mt-1">Total proposals</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-green-600">9</p>
              <p className="text-sm text-slate-500 mt-1">Grants awarded</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-purple-600">ETB 12.5M</p>
              <p className="text-sm text-slate-500 mt-1">Total funding</p>
            </CardContent>
          </Card>
        </div>

        {/* Final rankings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Final rankings - 2025 Seed Grant</CardTitle>
            <p className="text-xs text-slate-400">Approved by Director General on 2025-06-15</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {MOCK_FINAL_RANKINGS.map(proposal => (
                <div key={proposal.rank} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      proposal.rank <= 3 ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      #{proposal.rank}
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">{proposal.title}</p>
                      <p className="text-xs text-slate-500">{proposal.pi}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-lg">{proposal.score}%</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      proposal.status === 'recommended' ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {proposal.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Grant summary report */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Grant summary report</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b">
                <span className="text-slate-500">Total applications received</span>
                <span className="font-medium">47</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-slate-500">Passed Stage 1 screening</span>
                <span className="font-medium">32 (68%)</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-slate-500">Passed Stage 2 review</span>
                <span className="font-medium">9 (28%)</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-slate-500">Selected for funding</span>
                <span className="font-medium text-green-600">3 (9%)</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
  )
}