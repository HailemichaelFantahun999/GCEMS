import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const MOCK_GRANT_REPORTS = [
  { 
    id: 1, 
    title: '2025 Seed Grant - Final Report', 
    period: 'Jan 2025 - Jun 2025',
    totalApplications: 47,
    funded: 3,
    totalBudget: 'ETB 6,300,000',
    status: 'finalized',
    approvedDate: '2025-06-15'
  },
  { 
    id: 2, 
    title: '2024 Scale-up Grant - Completion Report', 
    period: 'Jan 2024 - Dec 2024',
    totalApplications: 32,
    funded: 5,
    totalBudget: 'ETB 12,500,000',
    status: 'completed',
    approvedDate: '2024-12-20'
  },
]

const MOCK_UTILIZATION_REPORTS = [
  { grant: 'Neonatal monitoring device', grantee: 'Abebe Bekele', disbursed: 'ETB 1,500,000', utilized: '85%', status: 'on_track' },
  { grant: 'AI TB screening', grantee: 'Meron Alemu', disbursed: 'ETB 2,000,000', utilized: '72%', status: 'on_track' },
  { grant: 'Nutrition app', grantee: 'Tigist Worku', disbursed: 'ETB 1,800,000', utilized: '91%', status: 'on_track' },
]

export default function ObserverReports() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Grant Reports</h1>
        <p className="text-slate-500 text-sm mt-1">Read-only access to official grant reports</p>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-purple-800">
          <strong>Read-only Access:</strong> These reports are for observation purposes only. 
          Contact the GCE Secretariat for official copies or clarifications.
        </p>
      </div>

      {/* Competition Reports */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Grant Competition Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {MOCK_GRANT_REPORTS.map(report => (
              <div key={report.id} className="border border-slate-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-slate-800">{report.title}</h3>
                    <p className="text-sm text-slate-500">Period: {report.period}</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-green-50 text-green-700">
                    {report.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-4 gap-4 text-sm">
                  <div className="p-2 bg-slate-50 rounded">
                    <p className="text-xs text-slate-400">Applications</p>
                    <p className="font-medium">{report.totalApplications}</p>
                  </div>
                  <div className="p-2 bg-slate-50 rounded">
                    <p className="text-xs text-slate-400">Funded</p>
                    <p className="font-medium text-green-600">{report.funded}</p>
                  </div>
                  <div className="p-2 bg-slate-50 rounded">
                    <p className="text-xs text-slate-400">Total Budget</p>
                    <p className="font-medium">{report.totalBudget}</p>
                  </div>
                  <div className="p-2 bg-slate-50 rounded">
                    <p className="text-xs text-slate-400">Approved</p>
                    <p className="font-medium">{report.approvedDate}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Utilization Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Active Grant Utilization Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MOCK_UTILIZATION_REPORTS.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                <div>
                  <p className="font-medium text-slate-800">{item.grant}</p>
                  <p className="text-xs text-slate-500">Grantee: {item.grantee}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{item.disbursed}</p>
                  <p className={`text-xs ${parseInt(item.utilized) >= 75 ? 'text-green-600' : 'text-amber-600'}`}>
                    {item.utilized} utilized
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
