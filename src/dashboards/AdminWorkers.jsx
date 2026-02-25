import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

function AnimatedCounter({ value, duration = 1000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = value / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [value, duration]);

  return <>{count}</>;
}

function AdminWorkers() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkers();
  }, []);

  const fetchWorkers = async () => {
    try {
      const res = await api.get("/admin/workers");
      setWorkers(res.data.data || res.data || []);
    } catch {
      alert("Failed to load workers");
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (id) => {
    try {
      await api.patch(`/admin/worker/${id}/toggle-status`);
      fetchWorkers();
    } catch {
      alert("Failed to update worker status");
    }
  };

 return (
  <DashboardLayout title="Manage Workers">
{/* 🔙 BACK BUTTON */}
<div className="mb-4">
  <button
    className="btn btn-outline-dark rounded-pill px-4"
    onClick={() => window.history.back()}
  >
    ← Back to Dashboard
  </button>
</div>

{/* 🔥 SUMMARY BAR */}
{!loading && (
  <div
    className="p-4 rounded-4 shadow-lg mb-5 text-white"
    style={{
      background: "linear-gradient(135deg,#0f172a,#1e293b)"
    }}
  >
    <div className="d-flex justify-content-between flex-wrap">
      
      <div>
        <h4 className="fw-bold mb-1">Worker Control Center</h4>
        <p className="opacity-75 mb-0">
          Monitor, verify and manage platform workers.
        </p>
      </div>

      <div className="d-flex gap-3 mt-3 mt-md-0">

        <span className="badge bg-success fs-6 px-3 py-2">
          Active: {workers.filter(w => w.isActive).length}
        </span>

        <span className="badge bg-danger fs-6 px-3 py-2">
          Blocked: {workers.filter(w => !w.isActive).length}
        </span>

        <span className="badge bg-info fs-6 px-3 py-2">
          Verified: {workers.filter(w => w.isVerified).length}
        </span>

        <span className="badge bg-primary fs-6 px-3 py-2">
          Total: {workers.length}
        </span>

      </div>

    </div>
  </div>
)}


    {loading && (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" />
        <p className="mt-3 text-muted">Loading workers...</p>
      </div>
    )}

    {!loading && workers.length === 0 && (
      <div className="text-center py-5 text-muted">
        No workers found
      </div>
    )}

    {!loading && workers.length > 0 && (

      <div
        className="rounded-4 shadow-lg"
        style={{
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(0,0,0,0.05)"
        }}
      >
        <div className="table-responsive">

          <table className="table align-middle mb-0">

            <thead
              style={{
                background: "linear-gradient(90deg,#0f172a,#1e293b)",
                color: "white"
              }}
            >
              <tr>
                <th className="ps-4 py-3">Worker</th>
                <th>Email</th>
                <th>Skill</th>
                <th>Status</th>
                <th>Verification</th>
                <th className="text-end pe-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {workers.map((worker) => (
                <tr key={worker._id}>

                  {/* Worker Info */}
                  <td className="ps-4">
                    <div className="d-flex align-items-center gap-3">

                      <div
                        style={{
                          width: "42px",
                          height: "42px",
                          borderRadius: "50%",
                          background: "linear-gradient(135deg,#6366f1,#4f46e5)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "white",
                          fontWeight: "600"
                        }}
                      >
                        {worker.name?.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <div className="fw-semibold">
                          {worker.name}
                        </div>
                        <div className="text-muted small">
                          ID: {worker._id.slice(-6)}
                        </div>
                      </div>

                    </div>
                  </td>

                  {/* Email */}
                  <td className="text-muted">
                    {worker.email}
                  </td>

                  {/* Skill */}
                  <td>
                    <span
                      className="px-3 py-2 rounded-pill"
                      style={{
                        background: "rgba(79,70,229,0.1)",
                        color: "#4f46e5",
                        fontWeight: "500"
                      }}
                    >
                      {worker.skill || "Not Set"}
                    </span>
                  </td>

                  {/* Status */}
                  <td>
                    <span
                      className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill"
                      style={{
                        background: worker.isActive
                          ? "rgba(16,185,129,0.1)"
                          : "rgba(239,68,68,0.1)",
                        color: worker.isActive
                          ? "#10b981"
                          : "#ef4444",
                        fontWeight: "500"
                      }}
                    >
                      <span
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          background: worker.isActive
                            ? "#10b981"
                            : "#ef4444"
                        }}
                      ></span>

                      {worker.isActive ? "Active" : "Blocked"}
                    </span>
                  </td>

                  {/* Verification */}
                  <td>
                    <span
                      className={`badge px-3 py-2 ${
                        worker.isVerified
                          ? "bg-success"
                          : "bg-secondary"
                      }`}
                      style={{ fontWeight: "500" }}
                    >
                      {worker.isVerified
                        ? "Verified"
                        : "Not Verified"}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="text-end pe-4">
                    <button
                      className="btn rounded-pill px-4"
                      style={{
                        background: worker.isActive
                          ? "linear-gradient(90deg,#ef4444,#dc2626)"
                          : "linear-gradient(90deg,#10b981,#059669)",
                        color: "white",
                        border: "none",
                        fontWeight: "500"
                      }}
                      onClick={() => toggleStatus(worker._id)}
                    >
                      {worker.isActive
                        ? "Block"
                        : "Unblock"}
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

    )}

  </DashboardLayout>
);

}

export default AdminWorkers;