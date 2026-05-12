import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const MOCK_PROPOSALS = [
  { id: 1, title: 'Low-cost neonatal monitoring device', pi: 'Abebe Bekele', stage: 'Stage 1', assignedReviewers: [] },
  { id: 2, title: 'AI-based TB screening for rural clinics', pi: 'Meron Alemu', stage: 'Stage 1', assignedReviewers: ['Dawit T.'] },
  { id: 3, title: 'Mobile nutrition app for mothers', pi: 'Tigist Worku', stage: 'Stage 2', assignedReviewers: [] },
]

const MOCK_REVIEWERS = [
  { id: 1, name: 'Dr. Dawit Tadesse', role: 'Screening Committee', expertise: 'Maternal Health' },
  { id: 2, name: 'Dr. Selamawit Haile', role: 'Screening Committee', expertise: 'AMR' },
  { id: 3, name: 'Prof. Tekle Berhan', role: 'Taskforce', expertise: 'Nutrition' },
]

export default function ReviewAssignments() {
  const [selectedStage, setSelectedStage] = useState('Stage 1')
  const [assignments, setAssignments] = useState({})

  const assignReviewer = (proposalId, reviewerId) => {
    setAssignments(a => ({
      ...a,
      [proposalId]: [...(a[proposalId] || []), reviewerId]
    }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Review assignments</h1>
        <p className="text-slate-500 text-sm mt-1">Assign reviewers to proposals with COI checking</p>
      </div>

      <div className="flex gap-2 border-b border-slate-200">
        {['Stage 1', 'Stage 2', 'Stage 3'].map(stage => (
          <button
            key={stage}
            onClick={() => setSelectedStage(stage)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              selectedStage === stage
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {stage}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {MOCK_PROPOSALS.filter(p => p.stage === selectedStage).map(proposal => (
          <Card key={proposal.id} className="shadow-sm">
            <CardContent className="py-4">
              <div className="mb-3">
                <h3 className="font-medium text-slate-800">{proposal.title}</h3>
                <p className="text-sm text-slate-500">PI: {proposal.pi}</p>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <p className="text-xs font-semibold text-slate-500 mb-2">Assigned reviewers:</p>
                  <div className="flex flex-wrap gap-2">
                    {(assignments[proposal.id] || proposal.assignedReviewers).length === 0 ? (
                      <span className="text-xs text-slate-400">None assigned yet</span>
                    ) : (
                      (assignments[proposal.id] || proposal.assignedReviewers).map(r => (
                        <span key={r} className="text-xs bg-slate-100 px-2 py-1 rounded-full">{r}</span>
                      ))
                    )}
                  </div>
                </div>
                
                <div>
                  <select
                    onChange={e => assignReviewer(proposal.id, parseInt(e.target.value))}
                    className="border border-slate-200 rounded-md px-3 py-1.5 text-sm"
                    defaultValue=""
                  >
                    <option value="">+ Assign reviewer</option>
                    {MOCK_REVIEWERS.map(r => (
                      <option key={r.id} value={r.id}>{r.name} ({r.expertise})</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="mt-3 pt-3 border-t border-slate-100">
                <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded">
                  ⚠️ COI Check: Ensure assigned reviewers have no conflict of interest with {proposal.pi}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}