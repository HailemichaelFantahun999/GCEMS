import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const MOCK_CALLS = [
  { 
    id: 1, 
    title: '2025 Seed Grant', 
    type: 'Seed Grant',
    startDate: '2025-06-01',
    endDate: '2025-08-15',
    status: 'open',
    proposalCount: 23,
    priorityAreas: ['Maternal Health', 'AMR', 'Nutrition']
  },
  { 
    id: 2, 
    title: '2025 Transition to Scale', 
    type: 'Transition to Scale',
    startDate: '2025-06-01',
    endDate: '2025-09-01',
    status: 'open',
    proposalCount: 18,
    priorityAreas: ['Nutrition', 'NCD', 'Mental Health']
  },
  { 
    id: 3, 
    title: '2024 Validation Test', 
    type: 'Validation Test',
    startDate: '2024-03-01',
    endDate: '2024-12-15',
    status: 'closed',
    proposalCount: 34,
    priorityAreas: ['Malaria', 'Tuberculosis', 'HIV']
  },
]

export default function ManageCalls() {
  const [calls, setCalls] = useState(MOCK_CALLS)

  const toggleStatus = (id) => {
    setCalls(calls.map(call => 
      call.id === id ? { ...call, status: call.status === 'open' ? 'closed' : 'open' } : call
    ))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Calls for proposals</h1>
          <p className="text-slate-500 text-sm mt-1">Create and manage grant competitions</p>
        </div>
        <Link to="/admin/calls/new">
          <Button>+ New call</Button>
        </Link>
      </div>

      <div className="space-y-3">
        {calls.map(call => (
          <Card key={call.id} className="shadow-sm">
            <CardContent className="py-5">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <h2 className="font-semibold text-slate-800">{call.title}</h2>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      call.status === 'open' ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {call.status === 'open' ? 'Open' : 'Closed'}
                    </span>
                    <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{call.type}</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                    <div>
                      <span className="text-slate-400">Deadline:</span>
                      <span className="ml-2 text-slate-700">{call.endDate}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Proposals:</span>
                      <span className="ml-2 text-slate-700">{call.proposalCount}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Priority areas:</span>
                      <span className="ml-2 text-slate-700">{call.priorityAreas.join(', ')}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Link to={`/admin/calls/${call.id}/edit`}>
                    <Button variant="outline" size="sm">Edit</Button>
                  </Link>
                  <Button 
                    variant={call.status === 'open' ? 'destructive' : 'default'} 
                    size="sm"
                    onClick={() => toggleStatus(call.id)}
                  >
                    {call.status === 'open' ? 'Close' : 'Reopen'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}