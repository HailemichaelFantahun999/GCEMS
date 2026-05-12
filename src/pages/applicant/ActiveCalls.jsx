import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const MOCK_CALLS = [
  {
    id: 1,
    title: '2025 Seed Grant',
    type: 'Seed Grant',
    priority: ['Maternal Health', 'AMR', 'Nutrition'],
    deadline: '2025-08-15',
    description: 'Supports early-stage health innovations with proof-of-concept potential.',
    maxBudget: 'ETB 500,000',
  },
  {
    id: 2,
    title: '2025 Transition to Scale',
    type: 'Transition to Scale',
    priority: ['Nutrition', 'NCD', 'Mental Health'],
    deadline: '2025-09-01',
    description: 'For innovations ready to move from pilot to wider implementation.',
    maxBudget: 'ETB 2,000,000',
  },
]

function daysUntil(dateStr) {
  const diff = new Date(dateStr) - new Date()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export default function ActiveCalls() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Open calls for proposals</h1>
        <p className="text-slate-500 text-sm mt-1">Select a call to start your application.</p>
      </div>

      <div className="space-y-4">
        {MOCK_CALLS.map(call => {
          const days = daysUntil(call.deadline)
          const urgent = days <= 14
          return (
            <Card key={call.id} className="shadow-none">
              <CardContent className="py-5 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="font-semibold text-slate-800">{call.title}</h2>
                      <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full">
                        {call.type}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">{call.description}</p>
                  </div>
                  <Link to={`/applicant/calls/${call.id}/apply`} className="flex-shrink-0">
                    <Button>Apply now</Button>
                  </Link>
                </div>

                <div className="flex flex-wrap gap-4 text-xs text-slate-500 pt-1 border-t border-slate-100">
                  <span>
                    <span className="font-medium text-slate-700">Priority areas: </span>
                    {call.priority.join(', ')}
                  </span>
                  <span>
                    <span className="font-medium text-slate-700">Max budget: </span>
                    {call.maxBudget}
                  </span>
                  <span className={urgent ? 'text-red-600 font-medium' : ''}>
                    <span className="font-medium text-slate-700">Deadline: </span>
                    {call.deadline} {urgent ? `(${days} days left!)` : `(${days} days)`}
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}