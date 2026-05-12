import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const MOCK_ASSIGNED_PROPOSALS = [
  { id: 2, title: 'AI-based TB screening', pi: 'Meron Alemu', stage: 'Stage 2', status: 'pending', dueDate: '2025-06-18' },
  { id: 3, title: 'Mobile nutrition app', pi: 'Tigist Worku', stage: 'Stage 2', status: 'pending', dueDate: '2025-06-25' },
  { id: 4, title: 'Solar-powered vaccine fridge', pi: 'Dawit Tadesse', stage: 'Stage 3', status: 'pending', dueDate: '2025-06-30' },
]

export default function TaskforceDashboard() {
  const [coiSigned, setCoiSigned] = useState({})

  const signCOI = (proposalId) => {
    setCoiSigned(prev => ({ ...prev, [proposalId]: true }))
  }

  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">GCE Taskforce Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Stage 2 & 3 evaluation - External Access Only</p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-sm text-amber-800">
            <strong>⚠️ Confidentiality Notice:</strong> You are accessing this system as an external evaluator. 
            You must sign a Conflict of Interest (COI) declaration before viewing any proposal details.
          </p>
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
                {MOCK_ASSIGNED_PROPOSALS.filter(p => p.status === 'pending' && coiSigned[p.id]).length}
              </p>
              <p className="text-sm text-slate-500 mt-1">Pending evaluation</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-green-600">
                {Object.keys(coiSigned).length}
              </p>
              <p className="text-sm text-slate-500 mt-1">COI declarations signed</p>
            </CardContent>
          </Card>
        </div>

        {/* Assigned proposals */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Proposals for Stage 2 & 3 Evaluation</CardTitle>
            <p className="text-xs text-slate-400">COI declaration required before access</p>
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
                      Stage: <span className="font-medium text-blue-600">{proposal.stage}</span> | Due: {proposal.dueDate}
                    </div>
                    
                    {!coiSigned[proposal.id] ? (
                      <Button 
                        size="sm" 
                        onClick={() => signCOI(proposal.id)}
                        className="bg-amber-600 hover:bg-amber-700"
                      >
                        Sign COI Declaration First
                      </Button>
                    ) : (
                      <Link to={`/taskforce/proposals/${proposal.id}`}>
                        <Button size="sm">
                          {proposal.status === 'pending' ? 'Start evaluation' : 'Continue evaluation'}
                        </Button>
                      </Link>
                    )}
                  </div>
                  
                  {!coiSigned[proposal.id] && (
                    <p className="text-xs text-amber-600 mt-2 bg-amber-50 p-2 rounded">
                      ⚠️ You must sign the Conflict of Interest (Annex 4) declaration before viewing this proposal per GCE confidentiality guidelines.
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
