import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const MOCK_FINAL_RANKINGS = [
  { rank: 1, title: 'Low-cost neonatal monitoring device', pi: 'Abebe Bekele', institution: 'Addis Ababa University', score: 92, status: 'recommended', funding: 'ETB 2,500,000' },
  { rank: 2, title: 'AI-based TB screening', pi: 'Meron Alemu', institution: 'Ethiopian Public Health Institute', score: 88, status: 'recommended', funding: 'ETB 2,000,000' },
  { rank: 3, title: 'Mobile nutrition app', pi: 'Tigist Worku', institution: 'University of Gondar', score: 85, status: 'recommended', funding: 'ETB 1,800,000' },
  { rank: 4, title: 'Portable malaria diagnostic', pi: 'Dawit Tadesse', institution: 'Jimma University', score: 67, status: 'reserve', funding: '-' },
  { rank: 5, title: 'Solar-powered vaccine fridge', pi: 'Solomon Kebede', institution: 'Bahir Dar University', score: 64, status: 'reserve', funding: '-' },
]

export default function ObserverRankings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Final Rankings</h1>
        <p className="text-slate-500 text-sm mt-1">Official grant competition results - Read only</p>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-purple-800">
          <strong>Read-only Access:</strong> These rankings have been finalized and approved by the Director General. 
          Observers may view but cannot modify any results.
        </p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-blue-600">47</p>
            <p className="text-sm text-slate-500 mt-1">Total proposals</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-green-600">3</p>
            <p className="text-sm text-slate-500 mt-1">Grants awarded</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-purple-600">ETB 6.3M</p>
            <p className="text-sm text-slate-500 mt-1">Total funding</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-amber-600">6.4%</p>
            <p className="text-sm text-slate-500 mt-1">Success rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Rankings table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">2025 Seed Grant - Final Rankings</CardTitle>
          <p className="text-xs text-slate-400">Approved by Director General on 2025-06-15</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MOCK_FINAL_RANKINGS.map(proposal => (
              <div key={proposal.rank} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    proposal.rank <= 3 ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                    #{proposal.rank}
                  </div>
                  <div>
                    <p className="font-medium text-slate-800">{proposal.title}</p>
                    <p className="text-xs text-slate-500">{proposal.pi} · {proposal.institution}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-lg">{proposal.score}%</p>
                  <div className="flex items-center gap-2 justify-end">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      proposal.status === 'recommended' ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {proposal.status}
                    </span>
                    {proposal.funding !== '-' && (
                      <span className="text-xs text-slate-500">{proposal.funding}</span>
                    )}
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
