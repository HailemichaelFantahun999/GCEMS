import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const MOCK_ASSIGNED_PROPOSALS = [
  { id: 1, title: 'Low-cost neonatal monitoring device', pi: 'Abebe Bekele', stage: 'Stage 1', status: 'pending', dueDate: '2025-06-20' },
  { id: 2, title: 'AI-based TB screening', pi: 'Meron Alemu', stage: 'Stage 2', status: 'in_progress', dueDate: '2025-06-18' },
  { id: 3, title: 'Mobile nutrition app', pi: 'Tigist Worku', stage: 'Stage 2', status: 'pending', dueDate: '2025-06-25' },
]

export default function ReviewerDashboard() {
  const [coiSigned, setCoiSigned] = useState({})

  const signCOI = (proposalId) => {
    setCoiSigned(prev => ({ ...prev, [proposalId]: true }))
  }

  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Reviewer dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Your assigned proposals for review</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-blue-600">{MOCK_ASSIGNED_PROPOSALS.length}</p>
              <p className="text-sm text-slate-500 mt-1">Assigned proposals</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-amber-600">
                {MOCK_ASSIGNED_PROPOSALS.filter(p => p.status === 'pending').length}
              </p>
              <p className="text-sm text-slate-500 mt-1">Pending review</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-green-600">
                {MOCK_ASSIGNED_PROPOSALS.filter(p => p.status === 'completed').length}
              </p>
              <p className="text-sm text-slate-500 mt-1">Completed</p>
            </CardContent>
          </Card>
        </div>

        {/* Assigned proposals */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Proposals assigned to you</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_ASSIGNED_PROPOSALS.map(proposal => (
                <div key={proposal.id} className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-slate-800">{proposal.title}</h3>
                      <p className="text-sm text-slate-500">PI: {proposal.pi}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      proposal.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                      proposal.status === 'in_progress' ? 'bg-blue-50 text-blue-700' :
                      'bg-green-50 text-green-700'
                    }`}>
                      {proposal.status.replace('_', ' ')}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="text-slate-500">
                      Stage: {proposal.stage} | Due: {proposal.dueDate}
                    </div>
                    
                    {!coiSigned[proposal.id] && proposal.stage === 'Stage 2' ? (
                      <Button 
                        size="sm" 
                        onClick={() => signCOI(proposal.id)}
                        className="bg-amber-600 hover:bg-amber-700"
                      >
                        Sign COI Declaration First
                      </Button>
                    ) : (
                      <Link to={`/reviewer/proposals/${proposal.id}`}>
                        <Button size="sm">
                          {proposal.status === 'pending' ? 'Start review' : 'Continue review'}
                        </Button>
                      </Link>
                    )}
                  </div>
                  
                  {!coiSigned[proposal.id] && proposal.stage === 'Stage 2' && (
                    <p className="text-xs text-amber-600 mt-2 bg-amber-50 p-2 rounded">
                      ⚠️ You must sign the Conflict of Interest declaration before viewing this proposal.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
  )
}