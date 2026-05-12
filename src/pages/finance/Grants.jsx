import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const MOCK_GRANTS = [
  { id: 1, title: 'Neonatal monitoring device', grantee: 'Abebe Bekele', amount: 450000, disbursed: 150000, utilization: 85, status: 'active', agreementDate: '2025-01-15' },
  { id: 2, title: 'AI TB screening', grantee: 'Meron Alemu', amount: 2000000, disbursed: 500000, utilization: 45, status: 'active', agreementDate: '2025-02-01' },
  { id: 3, title: 'Nutrition app', grantee: 'Tigist Worku', amount: 750000, disbursed: 375000, utilization: 92, status: 'active', agreementDate: '2025-03-10' },
  { id: 4, title: 'Malaria diagnostic', grantee: 'Dawit Tadesse', amount: 600000, disbursed: 600000, utilization: 100, status: 'completed', agreementDate: '2024-06-01' },
]

export default function Grants() {
  const [selectedGrant, setSelectedGrant] = useState(null)

  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Active Grants</h1>
          <p className="text-slate-500 text-sm mt-1">View grant agreements and track utilization</p>
        </div>

        {/* Grants List */}
        <div className="space-y-4">
          {MOCK_GRANTS.map(grant => (
            <Card key={grant.id} className="shadow-sm">
              <CardContent className="pt-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-medium text-slate-800">{grant.title}</h3>
                    <p className="text-sm text-slate-500">{grant.grantee}</p>
                    <p className="text-xs text-slate-400 mt-1">Agreement signed: {grant.agreementDate}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    grant.status === 'active' ? 'bg-green-50 text-green-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {grant.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="p-3 bg-slate-50 rounded">
                    <p className="text-xs text-slate-400">Total Grant</p>
                    <p className="font-semibold text-slate-800">ETB {grant.amount.toLocaleString()}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded">
                    <p className="text-xs text-slate-400">Disbursed</p>
                    <p className="font-semibold text-slate-800">ETB {grant.disbursed.toLocaleString()}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded">
                    <p className="text-xs text-slate-400">Utilization</p>
                    <p className={`font-semibold ${grant.utilization >= 75 ? 'text-green-600' : 'text-amber-600'}`}>
                      {grant.utilization}%
                    </p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="text-slate-500">{grant.disbursed.toLocaleString()} / {grant.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${grant.utilization >= 75 ? 'bg-green-500' : 'bg-amber-500'}`}
                      style={{ width: `${(grant.disbursed / grant.amount) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline">View Agreement</Button>
                  <Button size="sm" variant="outline">View Budget</Button>
                  {grant.status === 'active' && (
                    <Button size="sm">Request Payment</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
  )
}
