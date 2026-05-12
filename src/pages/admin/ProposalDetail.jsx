import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const MOCK_PROPOSAL = {
  id: 1,
  title: 'Low-cost neonatal monitoring device',
  applicant: 'Abebe Bekele',
  applicantEmail: 'abebe@gce.et',
  institution: 'Addis Ababa University',
  call: '2025 Seed Grant',
  submitted: '2025-06-10',
  stage: 'Stage 1',
  status: 'pending',
  scores: null,
  reviews: [],
  documents: {
    proposal: '/docs/proposal.pdf',
    cv: '/docs/cv.pdf',
    financial: '/docs/financial.pdf',
    guarantee: '/docs/guarantee.pdf',
  }
}

export default function ProposalDetail() {
  const { proposalId } = useParams()
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Proposal details</h1>
          <p className="text-slate-500 text-sm mt-1">ID: {proposalId}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/admin/proposals')}>
            Back
          </Button>
          <Button>Assign reviewers</Button>
        </div>
      </div>

      {/* Proposal info */}
      <Card>
        <CardHeader>
          <CardTitle>{MOCK_PROPOSAL.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-slate-500">Applicant</p>
              <p className="font-medium">{MOCK_PROPOSAL.applicant}</p>
              <p className="text-sm text-slate-600">{MOCK_PROPOSAL.applicantEmail}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Institution</p>
              <p className="font-medium">{MOCK_PROPOSAL.institution}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Call</p>
              <p className="font-medium">{MOCK_PROPOSAL.call}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Submitted</p>
              <p className="font-medium">{MOCK_PROPOSAL.submitted}</p>
            </div>
          </div>

          <div className="pt-4 border-t">
            <p className="text-sm text-slate-500 mb-2">Documents</p>
            <div className="flex gap-3">
              <Button variant="outline" size="sm">View proposal</Button>
              <Button variant="outline" size="sm">View CV</Button>
              <Button variant="outline" size="sm">Financial plan</Button>
              <Button variant="outline" size="sm">Bank guarantee</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Review timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Review timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-sm">✓</div>
              <div className="flex-1">
                <p className="text-sm font-medium">Stage 1 Screening</p>
                <p className="text-xs text-slate-400">Pending assignment</p>
              </div>
              <span className="text-xs text-amber-600">Not started</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-sm">2</div>
              <div className="flex-1">
                <p className="text-sm font-medium">Stage 2 In-depth Review</p>
                <p className="text-xs text-slate-400">Requires 2 reviewers</p>
              </div>
              <span className="text-xs text-slate-400">Locked</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-sm">3</div>
              <div className="flex-1">
                <p className="text-sm font-medium">Stage 3 Defense</p>
                <p className="text-xs text-slate-400">Taskforce evaluation</p>
              </div>
              <span className="text-xs text-slate-400">Locked</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action buttons */}
      <div className="flex gap-3">
        <Button variant="default">Move to Stage 2</Button>
        <Button variant="destructive">Reject proposal</Button>
      </div>
    </div>
  )
}