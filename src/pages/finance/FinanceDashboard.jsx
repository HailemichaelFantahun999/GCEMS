import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const MOCK_GRANTS = [
  { id: 1, title: 'Neonatal monitoring device', grantee: 'Abebe Bekele', amount: 450000, disbursed: 150000, utilization: 85, status: 'active' },
  { id: 2, title: 'AI TB screening', grantee: 'Meron Alemu', amount: 2000000, disbursed: 500000, utilization: 45, status: 'active' },
  { id: 3, title: 'Nutrition app', grantee: 'Tigist Worku', amount: 750000, disbursed: 375000, utilization: 92, status: 'active' },
]

const MOCK_PAYMENT_REQUESTS = [
  { id: 1, grant: 'Neonatal monitoring device', amount: 150000, requestDate: '2025-06-01', status: 'pending' },
  { id: 2, grant: 'AI TB screening', amount: 500000, requestDate: '2025-06-05', status: 'approved' },
]

export default function FinanceDashboard() {
  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Finance dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Grant disbursements and financial monitoring</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-blue-600">{MOCK_GRANTS.length}</p>
              <p className="text-sm text-slate-500 mt-1">Active grants</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-green-600">ETB 3.2M</p>
              <p className="text-sm text-slate-500 mt-1">Total disbursed</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-amber-600">ETB 1.8M</p>
              <p className="text-sm text-slate-500 mt-1">Pending approvals</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-purple-600">72%</p>
              <p className="text-sm text-slate-500 mt-1">Avg utilization</p>
            </CardContent>
          </Card>
        </div>

        {/* Grants with utilization */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Active grants - Utilization tracking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_GRANTS.map(grant => (
                <div key={grant.id} className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-slate-800">{grant.title}</h3>
                      <p className="text-sm text-slate-500">{grant.grantee}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">ETB {grant.disbursed.toLocaleString()}</p>
                      <p className="text-xs text-slate-500">of ETB {grant.amount.toLocaleString()}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Utilization rate</span>
                      <span className={grant.utilization >= 75 ? 'text-green-600 font-medium' : 'text-amber-600'}>
                        {grant.utilization}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${grant.utilization >= 75 ? 'bg-green-500' : 'bg-amber-500'}`}
                        style={{ width: `${grant.utilization}%` }}
                      />
                    </div>
                    {grant.utilization >= 75 ? (
                      <p className="text-xs text-green-600 mt-1">✓ Eligible for next disbursement</p>
                    ) : (
                      <p className="text-xs text-amber-600 mt-1">
                        ⚠️ Next disbursement blocked: Must reach 75% utilization first
                      </p>
                    )}
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <Button size="sm" variant="outline">View reports</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payment requests */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Pending payment requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {MOCK_PAYMENT_REQUESTS.filter(r => r.status === 'pending').map(request => (
                <div key={request.id} className="flex items-center justify-between p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{request.grant}</p>
                    <p className="text-xs text-slate-500">Requested: {request.requestDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-amber-700">ETB {request.amount.toLocaleString()}</p>
                    <div className="flex gap-2 mt-1">
                      <Button size="sm">Approve</Button>
                      <Button size="sm" variant="outline">Reject</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
  )
}