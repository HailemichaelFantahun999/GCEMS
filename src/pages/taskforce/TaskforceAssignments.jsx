import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const MOCK_ASSIGNED_PROPOSALS = [
  { id: 2, title: 'AI-based TB screening', pi: 'Meron Alemu', institution: 'Ethiopian Public Health Institute', stage: 'Stage 2', status: 'pending', dueDate: '2025-06-18' },
  { id: 3, title: 'Mobile nutrition app', pi: 'Tigist Worku', institution: 'University of Gondar', stage: 'Stage 2', status: 'pending', dueDate: '2025-06-25' },
  { id: 4, title: 'Solar-powered vaccine fridge', pi: 'Dawit Tadesse', institution: 'Addis Ababa University', stage: 'Stage 3', status: 'pending', dueDate: '2025-06-30' },
]

export default function TaskforceAssignments() {
  const [coiSigned, setCoiSigned] = useState({})

  const signCOI = (proposalId) => {
    setCoiSigned(prev => ({ ...prev, [proposalId]: true }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">My Assignments</h1>
        <p className="text-slate-500 text-sm mt-1">Stage 2 & 3 proposals assigned for evaluation</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-blue-600">{MOCK_ASSIGNED_PROPOSALS.length}</p>
            <p className="text-sm text-slate-500 mt-1">Total assigned</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-amber-600">
              {MOCK_ASSIGNED_PROPOSALS.filter(p => p.status === 'pending').length}
            </p>
            <p className="text-sm text-slate-500 mt-1">Pending evaluation</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-indigo-600">
              {MOCK_ASSIGNED_PROPOSALS.filter(p => coiSigned[p.id]).length}
            </p>
            <p className="text-sm text-slate-500 mt-1">COI signed</p>
          </CardContent>
        </Card>
      </div>

      {/* Assigned proposals */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Assigned Proposals for Evaluation</CardTitle>
          <p className="text-xs text-slate-400">COI declaration required per GCE confidentiality guidelines</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {MOCK_ASSIGNED_PROPOSALS.map(proposal => (
              <div key={proposal.id} className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-slate-800">{proposal.title}</h3>
                    <p className="text-sm text-slate-500">PI: {proposal.pi} · {proposal.institution}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700">
                      {proposal.stage}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      proposal.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                      proposal.status === 'in_progress' ? 'bg-blue-50 text-blue-700' :
                      'bg-green-50 text-green-700'
                    }`}>
                      {proposal.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="text-slate-500">
                    Due: <span className={new Date(proposal.dueDate) < new Date('2025-06-20') ? 'text-red-600 font-medium' : ''}>{proposal.dueDate}</span>
                  </div>
                  
                  {!coiSigned[proposal.id] ? (
                    <Button 
                      size="sm" 
                      onClick={() => signCOI(proposal.id)}
                      className="bg-amber-600 hover:bg-amber-700"
                    >
                      Sign COI Declaration
                    </Button>
                  ) : (
                    <Link to={`/taskforce/proposals/${proposal.id}`}>
                      <Button size="sm">
                        Start Evaluation
                      </Button>
                    </Link>
                  )}
                </div>
                
                {!coiSigned[proposal.id] && (
                  <p className="text-xs text-amber-600 mt-2 bg-amber-50 p-2 rounded">
                    ⚠️ You must sign the Conflict of Interest (Annex 4) declaration before evaluating this proposal.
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
