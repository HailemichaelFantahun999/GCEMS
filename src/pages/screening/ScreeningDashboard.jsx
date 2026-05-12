import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const MOCK_ASSIGNED_PROPOSALS = [
  { id: 1, title: 'Low-cost neonatal monitoring device', pi: 'Abebe Bekele', institution: 'Addis Ababa University', submitted: '2025-06-10', status: 'pending' },
  { id: 2, title: 'AI-based TB screening', pi: 'Meron Alemu', institution: 'Ethiopian Public Health Institute', submitted: '2025-06-08', status: 'pending' },
  { id: 3, title: 'Mobile nutrition app', pi: 'Tigist Worku', institution: 'University of Gondar', submitted: '2025-06-05', status: 'completed' },
]

// Note: Screening Committee is INTERNAL - no COI required per GCE guidelines

const STAGE1_CRITERIA = [
  { id: 'eligibility', label: 'Eligibility (PI qualification, institution type)', pass: null },
  { id: 'formatting', label: 'Formatting compliance (Annex structure, font, margins)', pass: null },
  { id: 'wordLimits', label: 'Word limits respected (Annex 2 sections)', pass: null },
  { id: 'attachments', label: 'Required attachments present (CV, Financial plan, Bank guarantee if individual)', pass: null },
]

export default function ScreeningDashboard() {
  const [selectedProposal, setSelectedProposal] = useState(null)
  const [screeningResults, setScreeningResults] = useState({})

  const updateCriterion = (proposalId, criterionId, pass) => {
    setScreeningResults(prev => ({
      ...prev,
      [proposalId]: {
        ...prev[proposalId],
        [criterionId]: pass
      }
    }))
  }

  const submitScreening = (proposalId) => {
    const results = screeningResults[proposalId] || {}
    const allPassed = Object.values(results).every(v => v === true)
    
    if (allPassed) {
      alert('✓ Proposal passed Stage 1 screening. Moving to Stage 2.')
    } else {
      alert('❌ Proposal rejected: One or more criteria failed. "One F makes overall F" rule applied.')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Stage 1 Screening Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Screening Committee - Internal Access Only</p>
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
              <p className="text-sm text-slate-500 mt-1">Pending screening</p>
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

        {!selectedProposal ? (
          /* Proposal List - COI Check View */
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Assigned Proposals - COI Check Required</CardTitle>
              <p className="text-xs text-slate-400">Review titles and PIs only. Confirm no conflict before accessing full proposal.</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {MOCK_ASSIGNED_PROPOSALS.map(proposal => (
                  <div key={proposal.id} className="border border-slate-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium text-slate-800">{proposal.title}</h3>
                        <p className="text-sm text-slate-500">PI: {proposal.pi} · {proposal.institution}</p>
                        <p className="text-xs text-slate-400 mt-1">Submitted: {proposal.submitted}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          proposal.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                          'bg-green-50 text-green-700'
                        }`}>
                          {proposal.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <Button 
                        size="sm"
                        onClick={() => setSelectedProposal(proposal)}
                      >
                        View & Screen Proposal
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          /* Screening Interface */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">{selectedProposal.title}</h2>
                <p className="text-sm text-slate-500">PI: {selectedProposal.pi} · {selectedProposal.institution}</p>
              </div>
              <Button variant="outline" onClick={() => setSelectedProposal(null)}>
                ← Back to list
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Stage 1 Screening Checklist</CardTitle>
                <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded mt-2">
                  ⚠️ Rule: If ANY criterion fails → Proposal automatically rejected ("One F makes overall F")
                </p>
              </CardHeader>
              <CardContent className="space-y-5">
                {STAGE1_CRITERIA.map(crit => (
                  <div key={crit.id} className="space-y-2">
                    <p className="text-sm font-medium">{crit.label}</p>
                    <div className="flex gap-3">
                      {['Pass', 'Fail'].map(option => (
                        <label key={option} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name={`${selectedProposal.id}-${crit.id}`}
                            checked={(screeningResults[selectedProposal.id]?.[crit.id]) === (option === 'Pass')}
                            onChange={() => updateCriterion(selectedProposal.id, crit.id, option === 'Pass')}
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                
                <div className="pt-4 border-t">
                  <Button onClick={() => submitScreening(selectedProposal.id)} className="w-full">
                    Submit Screening Decision
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Document View (Read Only - No Download) */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Proposal Documents (View Only)</CardTitle>
                <p className="text-xs text-slate-400">Download disabled per confidentiality protocol</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                    <span className="text-sm">Annex 1: Basic Information</span>
                    <Button size="sm" variant="outline" disabled>View</Button>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                    <span className="text-sm">Annex 2: Project Details</span>
                    <Button size="sm" variant="outline" disabled>View</Button>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                    <span className="text-sm">Annex 3: Team & Budget</span>
                    <Button size="sm" variant="outline" disabled>View</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
  )
}
