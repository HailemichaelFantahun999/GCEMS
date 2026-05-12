import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

const MOCK_PAYMENT_REQUESTS = [
  { id: 1, grant: 'Neonatal monitoring device', grantee: 'Abebe Bekele', amount: 150000, requestDate: '2025-06-01', status: 'pending', utilization: 85 },
  { id: 2, grant: 'AI TB screening', grantee: 'Meron Alemu', amount: 500000, requestDate: '2025-06-05', status: 'pending', utilization: 45 },
  { id: 3, grant: 'Nutrition app', grantee: 'Tigist Worku', amount: 375000, requestDate: '2025-06-10', status: 'approved', utilization: 92 },
]

export default function Disbursements() {
  const [selectedRequest, setSelectedRequest] = useState(null)
  const [bankAdviceFile, setBankAdviceFile] = useState(null)
  const [showUploadModal, setShowUploadModal] = useState(false)

  const handleFileUpload = (e) => {
    setBankAdviceFile(e.target.files[0])
  }

  const approvePayment = (requestId) => {
    alert(`Payment request ${requestId} approved. Bank advice upload required.`)
    setShowUploadModal(true)
  }

  const submitBankAdvice = () => {
    alert('Bank advice uploaded and payment processed.')
    setShowUploadModal(false)
    setBankAdviceFile(null)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Disbursement Management</h1>
        <p className="text-slate-500 text-sm mt-1">Review and approve payment requests from grantees</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-amber-600">
              {MOCK_PAYMENT_REQUESTS.filter(r => r.status === 'pending').length}
            </p>
            <p className="text-sm text-slate-500 mt-1">Pending approvals</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-green-600">
              {MOCK_PAYMENT_REQUESTS.filter(r => r.status === 'approved').length}
            </p>
            <p className="text-sm text-slate-500 mt-1">Approved this month</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-blue-600">ETB 1.8M</p>
            <p className="text-sm text-slate-500 mt-1">Total pending</p>
          </CardContent>
        </Card>
      </div>

      {/* 75% Utilization Rule Alert */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="pt-4">
          <p className="text-sm font-medium text-blue-800">⚠️ 75% Utilization Rule</p>
          <p className="text-xs text-blue-700 mt-1">
            Per GCE guidelines: Subsequent disbursements are blocked until 75% of the previous tranche is settled.
            Check utilization rates before approving.
          </p>
        </CardContent>
      </Card>

      {/* Payment Requests */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Payment Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {MOCK_PAYMENT_REQUESTS.map(request => (
              <div key={request.id} className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-slate-800">{request.grant}</h3>
                    <p className="text-sm text-slate-500">{request.grantee}</p>
                    <p className="text-xs text-slate-400 mt-1">Requested: {request.requestDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-lg">ETB {request.amount.toLocaleString()}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      request.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                      'bg-green-50 text-green-700'
                    }`}>
                      {request.status}
                    </span>
                  </div>
                </div>

                {/* Utilization Check */}
                <div className="mb-3 p-3 bg-slate-50 rounded">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Current utilization</span>
                    <span className={request.utilization >= 75 ? 'text-green-600 font-medium' : 'text-amber-600'}>
                      {request.utilization}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${request.utilization >= 75 ? 'bg-green-500' : 'bg-amber-500'}`}
                      style={{ width: `${request.utilization}%` }}
                    />
                  </div>
                  {request.utilization >= 75 ? (
                    <p className="text-xs text-green-600 mt-1">✓ Eligible for disbursement</p>
                  ) : (
                    <p className="text-xs text-amber-600 mt-1">
                      ⚠️ Below 75% threshold - Disbursement blocked
                    </p>
                  )}
                </div>

                {request.status === 'pending' && request.utilization >= 75 && (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => approvePayment(request.id)}
                    >
                      Approve Payment
                    </Button>
                    <Button size="sm" variant="outline">Reject</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bank Advice Upload Modal */}
      {showUploadModal && (
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="text-base text-green-800">Upload Bank Advice</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label>Bank Advice Document</Label>
                <Input
                  type="file"
                  accept=".pdf,.jpg,.png"
                  onChange={handleFileUpload}
                  className="mt-1"
                />
                <p className="text-xs text-slate-500 mt-1">Upload scan of bank transfer confirmation</p>
              </div>
              {bankAdviceFile && (
                <p className="text-sm text-green-700">Selected: {bankAdviceFile.name}</p>
              )}
              <div className="flex gap-2">
                <Button onClick={submitBankAdvice} disabled={!bankAdviceFile}>
                  Submit Bank Advice
                </Button>
                <Button variant="outline" onClick={() => setShowUploadModal(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
