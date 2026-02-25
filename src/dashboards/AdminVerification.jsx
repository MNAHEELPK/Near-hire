import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";


function AdminVerification() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rejectReason, setRejectReason] = useState("");

  useEffect(() => {
    fetchWorkers();
  }, []);

  const fetchWorkers = async () => {
    try {
      const res = await api.get("/admin/workers");

const workersData = res.data.data || res.data || [];

setWorkers(Array.isArray(workersData) ? workersData : []);

    } catch {
      alert("Failed to load workers");
    } finally {
      setLoading(false);
    }
  };

  const verifyWorker = async (id) => {
    try {
      await api.patch(`/admin/worker/${id}/verify`);
      fetchWorkers();
    } catch {
      alert("Verification failed");
    }
  };

  const rejectWorker = async (id) => {
    if (!rejectReason) {
      alert("Please provide rejection reason");
      return;
    }

    try {
      await api.patch(`/admin/worker/${id}/reject`, {
        reason: rejectReason,
      });

      setRejectReason("");
      fetchWorkers();
    } catch {
      alert("Rejection failed");
    }
  };

  if (loading) return <p className="text-center mt-5">Loading...</p>;

  return (
  <DashboardLayout title="Worker Verification">

    {/* 🔙 BACK BUTTON */}
    <div className="mb-4">
      <button
        className="btn btn-outline-dark rounded-pill px-4"
        onClick={() => window.history.back()}
      >
        ← Back to Dashboard
      </button>
    </div>

    {/* 🔥 SUMMARY HEADER */}
    <div
      className="p-4 rounded-4 shadow-lg mb-5 text-white"
      style={{
        background: "linear-gradient(135deg,#0f172a,#1e293b)"
      }}
    >
      <div className="d-flex justify-content-between flex-wrap">
        <div>
          <h4 className="fw-bold mb-1">Verification Control Center</h4>
          <p className="opacity-75 mb-0">
            Review identity documents and approve trusted professionals.
          </p>
        </div>

        <div className="d-flex gap-3 mt-3 mt-md-0">
          <span className="badge bg-warning fs-6 px-3 py-2">
            Pending: {workers.filter(w => w.verification?.status === "pending").length}
          </span>

          <span className="badge bg-success fs-6 px-3 py-2">
            Verified: {workers.filter(w => w.verification?.status === "verified").length}
          </span>

          <span className="badge bg-danger fs-6 px-3 py-2">
            Rejected: {workers.filter(w => w.verification?.status === "rejected").length}
          </span>
        </div>
      </div>
    </div>

    {workers.length === 0 && (
      <div className="alert alert-info rounded-4">
        No workers available for verification.
      </div>
    )}

    {/* 🔥 WORKER CARDS */}
    <div className="row g-4">
      {workers.map((worker) => (
        <div className="col-md-4" key={worker._id}>
          <div
            className="card h-100 border-0 shadow-lg"
            style={{
              borderRadius: "18px",
              transition: "0.3s ease",
              overflow: "hidden"
            }}
          >
            {/* CARD HEADER */}
            <div
              className="p-3 text-white"
              style={{
                background:
                  worker.verification?.status === "verified"
                    ? "linear-gradient(135deg,#16a34a,#22c55e)"
                    : worker.verification?.status === "pending"
                    ? "linear-gradient(135deg,#f59e0b,#fbbf24)"
                    : worker.verification?.status === "rejected"
                    ? "linear-gradient(135deg,#dc2626,#ef4444)"
                    : "linear-gradient(135deg,#64748b,#94a3b8)"
              }}
            >
              <h5 className="fw-bold mb-0">{worker.name}</h5>
              <small>{worker.email}</small>
            </div>

            {/* BODY */}
            <div className="p-3">

              <p className="mb-2">
                <strong>Skill:</strong> {worker.skill}
              </p>

              <p className="mb-3">
                <strong>Status:</strong>{" "}
                <span
                  className={`badge ${
                    worker.verification?.status === "verified"
                      ? "bg-success"
                      : worker.verification?.status === "pending"
                      ? "bg-warning text-dark"
                      : worker.verification?.status === "rejected"
                      ? "bg-danger"
                      : "bg-secondary"
                  }`}
                >
                  {worker.verification?.status || "not_submitted"}
                </span>
              </p>

              {worker.verification?.documentUrl && (
                <a
                  href={worker.verification.documentUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-primary btn-sm w-100 mb-3 rounded-pill"
                >
                  View ID Proof
                </a>
              )}

              {/* ACTIONS */}
              {worker.verification?.status === "pending" && (
                <>
                  <button
                    className="btn btn-success btn-sm w-100 rounded-pill mb-2"
                    onClick={() => verifyWorker(worker._id)}
                  >
                    ✓ Approve Worker
                  </button>

                  <input
                    className="form-control form-control-sm rounded-pill mb-2"
                    placeholder="Rejection reason"
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                  />

                  <button
                    className="btn btn-danger btn-sm w-100 rounded-pill"
                    onClick={() => rejectWorker(worker._id)}
                  >
                    ✕ Reject Worker
                  </button>
                </>
              )}

            </div>
          </div>
        </div>
      ))}
    </div>

  </DashboardLayout>
);

  
}

export default AdminVerification;