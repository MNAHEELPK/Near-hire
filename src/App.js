import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import LoginRegister from "./auth/LoginRegister";
import UserDashboard from "./dashboards/UserDashboard";
import WorkerDashboard from "./dashboards/WorkerDashboard";
import Landing from "./pages/Landing";
import WorkerSettings from "./dashboards/WorkerSettings";
import AdminVerification from "./dashboards/AdminVerification";
import AdminDashboard from "./dashboards/AdminDashboard";
import WorkerVerification from "./dashboards/WorkerVerification";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminTickets from "./dashboards/AdminTickets";
import AdminUsers from "./dashboards/AdminUsers";
import AdminWorkers from "./dashboards/AdminWorkers";
import AdminRequests from "./pages/AdminRequests";
import About from "./pages/About";
import Help from "./pages/Help";
import Contact from "./pages/Contact";
import PageNotFound from "./pages/PageNotFound";




function App() {
  return (
    <Router>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<LoginRegister />} />

        {/* User Routes */}
        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRole="user">
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        {/* Worker Routes */}
        <Route
          path="/worker"
          element={
            <ProtectedRoute allowedRole="worker">
              <WorkerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/worker/settings"
          element={
            <ProtectedRoute allowedRole="worker">
              <WorkerSettings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/worker/verification"
          element={
            <ProtectedRoute allowedRole="worker">
              <WorkerVerification />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/verify"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminVerification />
            </ProtectedRoute>
          }
        />
        <Route
  path="/admin/tickets"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminTickets />
    </ProtectedRoute>
  }
/>

    <Route
  path="/admin/users"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminUsers />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/workers"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminWorkers />
    </ProtectedRoute>
  }
/>
    <Route
  path="/admin/requests/:status"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminRequests />
    </ProtectedRoute>
  }
/>


<Route path="/user/about" element={<About />} />
<Route path="/user/help" element={<Help />} />
<Route path="/user/contact" element={<Contact />} />




        {/* Fallback Route */}
<Route path="*" element={<PageNotFound />} />

      </Routes>
    </Router>
  );
}

export default App;