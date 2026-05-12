import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const MOCK_PROPOSALS = [
  { id: 1, title: 'Low-cost neonatal monitoring device', applicant: 'Abebe Bekele', call: '2025 Seed Grant', stage: 'Stage 1', status: 'pending', submitted: '2025-06-10' },
  { id: 2, title: 'AI-based TB screening for rural clinics', applicant: 'Meron Alemu', call: '2025 Seed Grant', stage: 'Stage 2', status: 'in_review', submitted: '2025-06-08' },
  { id: 3, title: 'Mobile nutrition app for mothers', applicant: 'Tigist Worku', call: '2025 Transition to Scale', stage: 'Stage 1', status: 'passed', submitted: '2025-06-05' },
  { id: 4, title: 'Portable malaria diagnostic device', applicant: 'Dawit Tadesse', call: '2025 Seed Grant', stage: 'Stage 2', status: 'rejected', submitted: '2025-06-01' },
  { id: 5, title: 'Telemedicine platform for rural Ethiopia', applicant: 'Selamawit Haile', call: '2025 Transition to Scale', stage: 'Stage 3', status: 'pending', submitted: '2025-05-28' },
]

const STAGE_FILTERS = ['All', 'Stage 1', 'Stage 2', 'Stage 3']
const STATUS_COLORS = {
  pending: 'bg-amber-50 text-amber-700',
  in_review: 'bg-blue-50 text-blue-700',
  passed: 'bg-green-50 text-green-700',
  rejected: 'bg-red-50 text-red-700',
}

export default function ProposalsList() {
  const [search, setSearch] = useState('')
  const [stageFilter, setStageFilter] = useState('All')

  const filteredProposals = MOCK_PROPOSALS.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
                          p.applicant.toLowerCase().includes(search.toLowerCase())
    const matchesStage = stageFilter === 'All' || p.stage === stageFilter
    return matchesSearch && matchesStage
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">All proposals</h1>
          <p className="text-slate-500 text-sm mt-1">Review and manage all submitted proposals</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search by title or applicant..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-4 py-2 text-sm"
          />
        </div>
        <div className="flex gap-2">
          {STAGE_FILTERS.map(filter => (
            <button
              key={filter}
              onClick={() => setStageFilter(filter)}
              className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                stageFilter === filter
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Proposals list */}
      <div className="space-y-3">
        {filteredProposals.map(proposal => (
          <Card key={proposal.id} className="shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="py-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <Link to={`/admin/proposals/${proposal.id}`}>
                    <h3 className="font-medium text-slate-800 hover:text-blue-600">
                      {proposal.title}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                    <span>{proposal.applicant}</span>
                    <span>•</span>
                    <span>{proposal.call}</span>
                    <span>•</span>
                    <span>Submitted: {proposal.submitted}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${STATUS_COLORS[proposal.status]}`}>
                    {proposal.status.replace('_', ' ')}
                  </span>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                    {proposal.stage}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}