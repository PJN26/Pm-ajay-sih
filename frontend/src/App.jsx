import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';

// Layout
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EnhancedDashboard from './pages/EnhancedDashboard';
import Agencies from './pages/Agencies';
import AgencyDetails from './pages/AgencyDetails';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import CreateProject from './pages/CreateProject';
import FundFlow from './pages/FundFlow';
import FundFlowTracking from './pages/FundFlowTracking';
import AgencyProjectRelationships from './pages/AgencyProjectRelationships';
import Communication from './pages/Communication';
import Users from './pages/Users';
import AuditLogs from './pages/AuditLogs';
import Profile from './pages/Profile';
import ExecutingAgencyPortal from './pages/ExecutingAgencyPortal';
import NotFound from './pages/NotFound';

// Store
import { loadUser } from './store/slices/authSlice';

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    // Load user on app mount if token exists
    const token = localStorage.getItem('token');
    if (token) {
      dispatch(loadUser());
    }
  }, [dispatch]);

  // Only show loading spinner if we're actually loading a user
  // Don't show it on initial load without a token
  const token = localStorage.getItem('token');
  if (loading && token) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route 
        path="/login" 
        element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} 
      />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analytics" element={<EnhancedDashboard />} />
        
        {/* Executing Agency Portal */}
        <Route path="/agency-portal" element={<ExecutingAgencyPortal />} />
        
        {/* Agencies */}
        <Route path="/agencies" element={<Agencies />} />
        <Route path="/agencies/:id" element={<AgencyDetails />} />
        
        {/* Projects */}
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/new" element={<CreateProject />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        
        {/* Fund Flow */}
        <Route path="/fund-flow" element={<FundFlow />} />
        <Route path="/fund-tracking" element={<FundFlowTracking />} />
        
        {/* Agency-Project Relationships */}
        <Route path="/agency-relationships" element={<AgencyProjectRelationships />} />
        
        {/* Communication */}
        <Route path="/communication" element={<Communication />} />
        
        {/* Users (Admin only) */}
        <Route path="/users" element={<Users />} />
        
        {/* Audit Logs */}
        <Route path="/audit-logs" element={<AuditLogs />} />
        
        {/* Profile */}
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* Redirects */}
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
