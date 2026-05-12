import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/public/LoginPage'
import RegisterPage from './pages/public/RegisterPage'
import ProtectedRoute from './components/shared/ProtectedRoute'
import ApplicantLayout from './components/shared/ApplicantLayout'
import ApplicantDashboard from './pages/applicant/ApplicantDashboard'
import ActiveCalls from './pages/applicant/ActiveCalls'
import MyProposals from './pages/applicant/MyProposals'
import ProposalForm from './pages/applicant/ProposalForm'
import Notifications from './pages/applicant/Notifications'
import AdminLayout from './components/shared/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageCalls from './pages/admin/ManageCalls'
import CallForm from './pages/admin/CallForm'
import ReviewAssignments from './pages/admin/ReviewAssignments'
import ProposalsList from './pages/admin/ProposalList'
import ProposalDetail from './pages/admin/ProposalDetail'
import WorkflowMonitor from './pages/admin/WorkflowMonitor'
import UserManagement from './pages/admin/UserManagement'
import ReviewerDashboard from './pages/reviewer/ReviewerDashboard'
import ReviewerLayout from './components/shared/ReviewerLayout'
import TaskforceDashboard from './pages/taskforce/TaskforceDashboard'
import TaskforceAssignments from './pages/taskforce/TaskforceAssignments'
import TaskforceCompleted from './pages/taskforce/TaskforceCompleted'
import TaskforceLayout from './components/shared/TaskforceLayout'
import FinanceDashboard from './pages/finance/FinanceDashboard'
import FinanceLayout from './components/shared/FinanceLayout'
import Disbursements from './pages/finance/Disbursements'
import Reports from './pages/finance/Reports'
import Grants from './pages/finance/Grants'
import ObserverDashboard from './pages/observer/ObserverDashboard'
import ObserverRankings from './pages/observer/ObserverRankings'
import ObserverReports from './pages/observer/ObserverReports'
import ObserverLayout from './components/shared/ObserverLayout'
import ScreeningDashboard from './pages/screening/ScreeningDashboard'
import CompletedScreenings from './pages/screening/CompletedScreenings'
import ScreeningLayout from './components/shared/ScreeningLayout'

export default function App() {
  return (
    <Routes>
      <Route path="/login"    element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Applicant */}
      <Route element={<ProtectedRoute allowedRoles={['applicant']} />}>
        <Route path="/applicant" element={
          <ApplicantLayout><ApplicantDashboard /></ApplicantLayout>
        }/>
        <Route path="/applicant/calls" element={
          <ApplicantLayout><ActiveCalls /></ApplicantLayout>
        }/>
        <Route path="/applicant/proposals" element={
          <ApplicantLayout><MyProposals /></ApplicantLayout>
        }/>
        <Route path="/applicant/notifications" element={
          <ApplicantLayout><Notifications /></ApplicantLayout>
        }/>
        <Route path="/applicant/calls/:callId/apply" element={
  <ApplicantLayout><ProposalForm /></ApplicantLayout>
}/>
      </Route>

      {/* Admin */}
      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="calls" element={<ManageCalls />} />
          <Route path="calls/new" element={<CallForm />} />
          <Route path="calls/:callId/edit" element={<CallForm />} />
          <Route path="proposals" element={<ProposalsList />} />
          <Route path="proposals/:proposalId" element={<ProposalDetail />} />
          <Route path="assignments" element={<ReviewAssignments />} />
          <Route path="workflow" element={<WorkflowMonitor />} />
          <Route path="users" element={<UserManagement />} />
        </Route>
      </Route>
      {/* Reviewer - Stage 1 only */}
      <Route element={<ProtectedRoute allowedRoles={['reviewer']} />}>
        <Route path="/reviewer" element={<ReviewerLayout />}>
          <Route index element={<ReviewerDashboard />} />
        </Route>
      </Route>

      {/* GCE Taskforce - Stage 2 & 3 only, external with COI requirement */}
      <Route element={<ProtectedRoute allowedRoles={['taskforce']} />}>
        <Route path="/taskforce" element={<TaskforceLayout />}>
          <Route index element={<TaskforceDashboard />} />
          <Route path="assignments" element={<TaskforceAssignments />} />
          <Route path="completed" element={<TaskforceCompleted />} />
        </Route>
      </Route>

      {/* Finance */}
      <Route element={<ProtectedRoute allowedRoles={['finance']} />}>
        <Route path="/finance" element={<FinanceLayout />}>
          <Route index element={<FinanceDashboard />} />
          <Route path="grants" element={<Grants />} />
          <Route path="disbursements" element={<Disbursements />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Route>

      {/* Observer */}
      <Route element={<ProtectedRoute allowedRoles={['observer', 'admin']} />}>
        <Route path="/observer" element={<ObserverLayout />}>
          <Route index element={<ObserverDashboard />} />
          <Route path="rankings" element={<ObserverRankings />} />
          <Route path="reports" element={<ObserverReports />} />
        </Route>
      </Route>

      {/* Screening Committee */}
      <Route element={<ProtectedRoute allowedRoles={['screening']} />}>
        <Route path="/screening" element={<ScreeningLayout />}>
          <Route index element={<ScreeningDashboard />} />
          <Route path="completed" element={<CompletedScreenings />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}