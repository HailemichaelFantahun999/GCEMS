import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const MOCK_WORKFLOW = {
  stage1: {
    total: 47,
    pending: 12,
    inProgress: 8,
    completed: 27,
    rejected: 0
  },
  stage2: {
    total: 27,
    pending: 10,
    inProgress: 8,
    completed: 9,
    rejected: 0
  },
  stage3: {
    total: 9,
    pending: 5,
    inProgress: 2,
    completed: 2,
    rejected: 0
  }
}

const MOCK_ASSIGNMENTS = [
  { id: 1, proposal: 'Neonatal monitoring device', reviewer: 'Dr. Dawit Tadesse', stage: 'Stage 1', status: 'pending', dueDate: '2025-06-20' },
  { id: 2, proposal: 'AI TB screening', reviewer: 'Dr. Selamawit Haile', stage: 'Stage 1', status: 'in_progress', dueDate: '2025-06-18' },
  { id: 3, proposal: 'Nutrition app', reviewer: 'Prof. Tekle Berhan', stage: 'Stage 2', status: 'pending', dueDate: '2025-06-25' },
  { id: 4, proposal: 'Malaria diagnostic', reviewer: 'Dr. Abebech Demissie', stage: 'Stage 2', status: 'completed', dueDate: '2025-06-15' },
]

const MOCK_DISCREPANCIES = [
  { id: 1, proposal: 'Neonatal monitoring device', scoreA: 78, scoreB: 42, difference: 36, reviewerA: 'Dr. Dawit Tadesse', reviewerB: 'Dr. Selamawit Haile' },
  { id: 2, proposal: 'Mobile health platform', scoreA: 85, scoreB: 62, difference: 23, reviewerA: 'Prof. Tekle Berhan', reviewerB: 'Dr. Abebech Demissie' },
]

export default function WorkflowMonitor() {
  const [selectedStage, setSelectedStage] = useState('Stage 1')

  const handleReevaluate = (proposalId) => {
    alert(`Triggering collaborative re-evaluation for proposal ID: ${proposalId}\n\nThe system will notify all reviewers to reconcile their scores.`)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Workflow monitor</h1>
        <p className="text-slate-500 text-sm mt-1">Track evaluation progress across all stages</p>
      </div>

      {/* Stage progress cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { key: 'stage1', name: 'Stage 1', label: 'Screening', data: MOCK_WORKFLOW.stage1 },
          { key: 'stage2', name: 'Stage 2', label: 'In-depth Review', data: MOCK_WORKFLOW.stage2 },
          { key: 'stage3', name: 'Stage 3', label: 'Defense', data: MOCK_WORKFLOW.stage3 }
        ].map((stage) => {
          const data = stage.data
          const progress = (data.completed / data.total) * 100
          return (
            <Card key={stage.key} className="shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">{stage.name}: {stage.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-semibold">{data.completed} / {data.total}</p>
                <div className="mt-2 w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${progress}%` }} />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <p className="text-slate-400">Pending</p>
                    <p className="font-medium">{data.pending}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">In progress</p>
                    <p className="font-medium">{data.inProgress}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Completed</p>
                    <p className="font-medium">{data.completed}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Stage tabs for assignments */}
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
            {stage} Assignments
          </button>
        ))}
      </div>

      {/* Assignments table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{selectedStage} - Current assignments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-slate-200">
                <tr className="text-left">
                  <th className="pb-2 font-medium text-slate-500">Proposal</th>
                  <th className="pb-2 font-medium text-slate-500">Reviewer</th>
                  <th className="pb-2 font-medium text-slate-500">Status</th>
                  <th className="pb-2 font-medium text-slate-500">Due date</th>
                  <th className="pb-2 font-medium text-slate-500">Action</th>
                 </tr>
              </thead>
              <tbody>
                {MOCK_ASSIGNMENTS.filter(a => a.stage === selectedStage).map(assignment => (
                  <tr key={assignment.id} className="border-b border-slate-100">
                    <td className="py-2 font-medium">{assignment.proposal}</td>
                    <td className="py-2">{assignment.reviewer}</td>
                    <td className="py-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        assignment.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                        assignment.status === 'in_progress' ? 'bg-blue-50 text-blue-700' :
                        'bg-green-50 text-green-700'
                      }`}>
                        {assignment.status === 'in_progress' ? 'In Progress' : 
                         assignment.status === 'completed' ? 'Completed' : 'Pending'}
                      </span>
                    </td>
                    <td className="py-2">{assignment.dueDate}</td>
                    <td className="py-2">
                      <button className="text-blue-600 hover:underline text-xs">
                        Send reminder
                      </button>
                    </td>
                  </tr>
                ))}
                {MOCK_ASSIGNMENTS.filter(a => a.stage === selectedStage).length === 0 && (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-slate-400">
                      No assignments found for {selectedStage}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Discrepancy alerts - Only show for Stage 2+ */}
      {(selectedStage === 'Stage 2' || selectedStage === 'Stage 3') && (
        <Card className="border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle className="text-base text-amber-800">
              ⚠️ Score Discrepancy Alerts
            </CardTitle>
            <p className="text-xs text-amber-700">
              Per GCE guidelines: Score differences &gt;20% require collaborative re-evaluation
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {MOCK_DISCREPANCIES.map(discrepancy => (
                <div key={discrepancy.id} className="flex justify-between items-center p-3 bg-white rounded-lg border border-amber-200">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-800">{discrepancy.proposal}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {discrepancy.reviewerA}: {discrepancy.scoreA}% · {discrepancy.reviewerB}: {discrepancy.scoreB}%
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-red-600">Diff: {discrepancy.difference}%</span>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleReevaluate(discrepancy.id)}
                      className="border-amber-400 text-amber-700 hover:bg-amber-100"
                    >
                      Trigger Re-evaluation
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}