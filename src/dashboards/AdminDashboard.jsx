import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";


function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get("/admin/stats");
      setStats(res.data.data);
    } catch {
      alert("Failed to load admin stats");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center mt-5">Loading...</p>;

return (
  <DashboardLayout title="Admin Control Center">

    {/* 🔥 OVERVIEW HEADER */}
    <div
      className="p-4 mb-5 rounded-4 text-white shadow-lg"
      style={{
        background: "linear-gradient(135deg,#1e3a8a,#2563eb)"
      }}
    >
      <h3 className="fw-bold mb-2">System Overview</h3>
      <p className="opacity-75 mb-0">
        Monitor platform performance, manage users, and control operations.
      </p>
    </div>

    {/* 🔥 STATS GRID */}
    <div className="row g-4 mb-5">

      <StatCard title="Total Users" value={stats.totalUsers} icon="👥" color="#3b82f6" />
      <StatCard title="Total Workers" value={stats.totalWorkers} icon="🛠️" color="#6366f1" />
      <StatCard title="Active Workers" value={stats.activeWorkers} icon="✅" color="#10b981" />
      <StatCard title="Blocked Users" value={stats.blockedUsers} icon="🚫" color="#ef4444" />
      <StatCard title="Blocked Workers" value={stats.blockedWorkers} icon="⛔" color="#dc2626" />
      <StatCard title="Pending Verifications" value={stats.pendingVerifications} icon="⏳" color="#f59e0b" />
      <StatCard title="Pending Requests" value={stats.pendingRequests} icon="📩" color="#0ea5e9" />
      <StatCard title="Completed Jobs" value={stats.completedRequests} icon="🏆" color="#22c55e" />
      <StatCard title="Open Tickets" value={stats.openTickets} icon="🎫" color="#64748b" />

    </div>

    {/* 🔥 MANAGEMENT SECTION */}
    <div className="row g-4">

      {/* USER MANAGEMENT */}
      <div className="col-md-6">
        <div className="card border-0 shadow-lg p-4 h-100 rounded-4">
          <h5 className="fw-bold mb-4">User Management</h5>

          <div className="d-grid gap-3">
            <button
              className="btn btn-primary rounded-pill"
              onClick={() => navigate("/admin/users")}
            >
              Manage Users
            </button>

            <button
              className="btn btn-outline-danger rounded-pill"
              onClick={() => navigate("/admin/workers")}
            >
              Manage Workers
            </button>

            <button
              className="btn btn-warning rounded-pill"
              onClick={() => navigate("/admin/verify")}
            >
              Verify Workers
            </button>
          </div>
        </div>
      </div>

      {/* REQUEST & SUPPORT */}
      <div className="col-md-6">
        <div className="card border-0 shadow-lg p-4 h-100 rounded-4">
          <h5 className="fw-bold mb-4">Requests & Support</h5>

          <div className="d-grid gap-3">
            <button
              className="btn btn-outline-warning rounded-pill"
              onClick={() => navigate("/admin/requests/pending")}
            >
              Pending Requests
            </button>

            <button
              className="btn btn-outline-primary rounded-pill"
              onClick={() => navigate("/admin/requests/accepted")}
            >
              Accepted Requests
            </button>

            <button
              className="btn btn-outline-success rounded-pill"
              onClick={() => navigate("/admin/requests/completed")}
            >
              Completed Requests
            </button>

            <button
              className="btn btn-dark rounded-pill"
              onClick={() => navigate("/admin/tickets")}
            >
              Support Tickets
            </button>
          </div>
        </div>
      </div>

    </div>

  </DashboardLayout>
);



}


function StatCard({ title, value, icon, color }) {
  return (
    <div className="col-md-4 col-lg-3">
      <div
        className="card border-0 shadow-lg p-4 h-100 rounded-4"
        style={{
          borderLeft: `6px solid ${color}`,
          transition: "0.3s ease"
        }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span style={{ fontSize: "24px" }}>{icon}</span>
        </div>

        <h6 className="text-muted mb-2">{title}</h6>

        <h2 className="fw-bold" style={{ color }}>
          {value}
        </h2>
      </div>
    </div>
  );
}




export default AdminDashboard;