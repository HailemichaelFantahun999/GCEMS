import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

const MOCK_REPORTS = [
  { id: 1, grant: 'Neonatal monitoring device', grantee: 'Abebe Bekele', type: 'Quarterly Progress Report', period: 'Q1 2025', submitted: '2025-04-15', status: 'approved' },
  { id: 2, grant: 'AI TB screening', grantee: 'Meron Alemu', type: 'Statement of Expenditure (SOE)', period: 'Q1 2025', submitted: '2025-04-10', status: 'pending' },
  { id: 3, grant: 'Nutrition app', grantee: 'Tigist Worku', type: 'Quarterly Progress Report', period: 'Q2 2025', submitted: '2025-07-15', status: 'pending' },
]

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState(null)
  const [soeFile, setSoeFile] = useState(null)
  const [showUploadModal, setShowUploadModal] = useState(false)

  const handleFileUpload = (e) => {
    setSoeFile(e.target.files[0])
  }

  const submitReport = () => {
    alert('SOE uploaded successfully. Finance review pending.')
    setShowUploadModal(false)
    setSoeFile(null)
  }

  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-800">Grantee Reports</h1>
            <p className="text-slate-500 text-sm mt-1">Review quarterly progress reports and Statements of Expenditure</p>
          </div>
          <Button>+ Upload Bank Advice</Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-amber-600">
                {MOCK_REPORTS.filter(r => r.status === 'pending').length}
              </p>
              <p className="text-sm text-slate-500 mt-1">Pending review</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-green-600">
                {MOCK_REPORTS.filter(r => r.status === 'approved').length}
              </p>
              <p className="text-sm text-slate-500 mt-1">Approved</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-5 pb-4">
              <p className="text-2xl font-semibold text-blue-600">{MOCK_REPORTS.length}</p>
              <p className="text-sm text-slate-500 mt-1">Total submitted</p>
            </CardContent>
          </Card>
        </div>

        {/* Reports List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Submitted Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {MOCK_REPORTS.map(report => (
                <div key={report.id} className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium text-slate-800">{report.grant}</h3>
                      <p className="text-sm text-slate-500">{report.grantee}</p>
                      <div className="flex items-center gap-3 mt-2 text-sm text-slate-400">
                        <span>{report.type}</span>
                        <span>•</span>
                        <span>{report.period}</span>
                        <span>•</span>
                        <span>Submitted: {report.submitted}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        report.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                        'bg-green-50 text-green-700'
                      }`}>
                        {report.status}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">View Report</Button>
                      {report.status === 'pending' && (
                        <>
                          <Button size="sm">Approve</Button>
                          <Button size="sm" variant="outline">Request Revision</Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* SOE Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Statement of Expenditure (SOE) Upload</CardTitle>
            <p className="text-xs text-slate-400">Finance Directorate uploads bank advice upon transfer</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label>Upload Bank Advice</Label>
                <Input 
                  type="file"
                  accept=".pdf,.jpg,.png"
                  onChange={handleFileUpload}
                  className="mt-1"
                />
                <p className="text-xs text-slate-500 mt-1">Upload scan of bank transfer confirmation for disbursement</p>
              </div>
              {soeFile && (
                <p className="text-sm text-green-700">Selected: {soeFile.name}</p>
              )}
              <Button onClick={submitReport} disabled={!soeFile}>
                Upload Bank Advice
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Due Reports Alert */}
        <Card className="border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle className="text-base text-amber-800">⚠️ Overdue Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-white rounded">
                <div>
                  <p className="text-sm font-medium">Mobile nutrition app - Q1 Report</p>
                  <p className="text-xs text-slate-500">Due: 2025-04-15 · Overdue by 60 days</p>
                </div>
                <Button size="sm" variant="outline">Send Reminder</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
  )
}
