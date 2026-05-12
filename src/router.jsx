import { createBrowserRouter, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

// Route Guard Components
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  return children;
};

// Public Pages
const Landing = () => <div>Landing Page</div>;
const Login = () => <div>Login Page</div>;
const Register = () => <div>Register Page</div>;

// Applicant Pages
const ApplicantDashboard = () => <div>Applicant Dashboard</div>;
const SubmitProposal = () => <div>Submit Proposal</div>;
const TrackStatus = () => <div>Track Status</div>;

// Admin Pages
const AdminDashboard = () => <div>Admin Dashboard</div>;
const Calls = () => <div>Calls Management</div>;
const Assignments = () => <div>Assignments</div>;
const Reports = () => <div>Reports</div>;

// Reviewer Pages
const ReviewerDashboard = () => <div>Reviewer Dashboard</div>;
const COIGate = () => <div>COI Gate</div>;
const ScorecardViews = () => <div>Scorecard Views</div>;

// Finance Pages
const FinanceDashboard = () => <div>Finance Dashboard</div>;
const Disbursements = () => <div>Disbursements</div>;
const SOE = () => <div>Statement of Expenditure</div>;

// Observer Pages
const ObserverDashboard = () => <div>Observer Dashboard</div>;
const Rankings = () => <div>Rankings</div>;
const ObserverReports = () => <div>Reports (Read-only)</div>;

// Error Pages
const Unauthorized = () => <div>Unauthorized Access</div>;
const NotFound = () => <div>404 - Page Not Found</div>;

const router = createBrowserRouter([
  {
    path: '/',
    element: <Landing />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/applicant',
    element: (
      <ProtectedRoute allowedRoles={['applicant']}>
        <ApplicantDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/applicant/submit',
    element: (
      <ProtectedRoute allowedRoles={['applicant']}>
        <SubmitProposal />
      </ProtectedRoute>
    ),
  },
  {
    path: '/applicant/track',
    element: (
      <ProtectedRoute allowedRoles={['applicant']}>
        <TrackStatus />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/calls',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <Calls />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/assignments',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <Assignments />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin/reports',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <Reports />
      </ProtectedRoute>
    ),
  },
  {
    path: '/reviewer',
    element: (
      <ProtectedRoute allowedRoles={['reviewer']}>
        <ReviewerDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/reviewer/coi',
    element: (
      <ProtectedRoute allowedRoles={['reviewer']}>
        <COIGate />
      </ProtectedRoute>
    ),
  },
  {
    path: '/reviewer/scorecards',
    element: (
      <ProtectedRoute allowedRoles={['reviewer']}>
        <ScorecardViews />
      </ProtectedRoute>
    ),
  },
  {
    path: '/finance',
    element: (
      <ProtectedRoute allowedRoles={['finance']}>
        <FinanceDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/finance/disbursements',
    element: (
      <ProtectedRoute allowedRoles={['finance']}>
        <Disbursements />
      </ProtectedRoute>
    ),
  },
  {
    path: '/finance/soe',
    element: (
      <ProtectedRoute allowedRoles={['finance']}>
        <SOE />
      </ProtectedRoute>
    ),
  },
  {
    path: '/observer',
    element: (
      <ProtectedRoute allowedRoles={['observer']}>
        <ObserverDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/observer/rankings',
    element: (
      <ProtectedRoute allowedRoles={['observer']}>
        <Rankings />
      </ProtectedRoute>
    ),
  },
  {
    path: '/observer/reports',
    element: (
      <ProtectedRoute allowedRoles={['observer']}>
        <ObserverReports />
      </ProtectedRoute>
    ),
  },
  {
    path: '/unauthorized',
    element: <Unauthorized />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default router;
