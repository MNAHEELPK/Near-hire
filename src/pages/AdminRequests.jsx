import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";

function AdminRequests() {
  const { status } = useParams();
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, [status]);

  const fetchRequests = async () => {
    try {
      const res = await api.get("/admin/requests");
      const allRequests = res.data.data || [];

      const filtered = allRequests.filter(
        (req) => req.status === status
      );

      setRequests(filtered);
      setLoading(false);
    } catch (err) {
      console.error(err);
      alert("Failed to load requests");
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    if (status === "pending") return "bg-warning text-dark";
    if (status === "accepted") return "bg-primary";
    if (status === "completed") return "bg-success";
    return "bg-secondary";
  };

  if (loading) {
    return (
      <DashboardLayout title="Loading Requests...">
        <div className="text-center mt-5">
          <div className="spinner-border text-primary"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title={`Requests - ${status.toUpperCase()}`}>

      {/* 🔙 BACK BUTTON */}
      <div className="mb-4">
        <button
          className="btn btn-outline-dark rounded-pill px-4"
          onClick={() => navigate("/admin")}
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* 🔥 SUMMARY BAR */}
      <div
        className="p-4 rounded-4 shadow-lg mb-5 text-white"
        style={{
          background: "linear-gradient(135deg,#0f172a,#1e293b)"
        }}
      >
        <div className="d-flex justify-content-between flex-wrap">
          <div>
            <h4 className="fw-bold mb-1">
              {status.toUpperCase()} Requests
            </h4>
            <p className="opacity-75 mb-0">
              Monitor and manage all {status} service requests.
            </p>
          </div>

          <div className="mt-3 mt-md-0">
            <span className="badge bg-light text-dark fs-6 px-4 py-2">
              Total: {requests.length}
            </span>
          </div>
        </div>
      </div>

      {/* 🔥 REQUEST CARDS */}
      {requests.length === 0 ? (
        <div className="text-center p-5 bg-light rounded shadow-sm">
          <h5 className="fw-bold">No {status} requests found</h5>
          <p className="text-muted mb-0">
            All clear for now.
          </p>
        </div>
      ) : (
        <div className="row g-4">
          {requests.map((req) => (
            <div key={req._id} className="col-md-6">
  <div
    className="h-100 position-relative rounded-4 shadow-lg p-4"
    style={{
      background: "#ffffff",
      border: "1px solid #e5e7eb",
      transition: "all 0.3s ease",
      overflow: "hidden"
    }}
  >

    {/* LEFT STATUS STRIP */}
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: "6px",
        background:
          req.status === "pending"
            ? "#f59e0b"
            : req.status === "accepted"
            ? "#3b82f6"
            : req.status === "completed"
            ? "#10b981"
            : "#6b7280"
      }}
    ></div>

    {/* HEADER */}
    <div className="d-flex justify-content-between align-items-start mb-4">

      <div>
        <h5 className="fw-bold mb-1" style={{ fontSize: "17px" }}>
          {req.user?.name}
        </h5>
        <small className="text-muted">
          Assigned to: {req.worker?.name}
        </small>
      </div>

      <span
        className={`badge px-3 py-2 rounded-pill ${
          req.status === "pending"
            ? "bg-warning text-dark"
            : req.status === "accepted"
            ? "bg-primary"
            : req.status === "completed"
            ? "bg-success"
            : "bg-secondary"
        }`}
        style={{ fontSize: "12px", letterSpacing: "0.5px" }}
      >
        {req.status.toUpperCase()}
      </span>

    </div>

    {/* DIVIDER */}
    <hr style={{ opacity: 0.08 }} />

    {/* DETAILS GRID */}
    <div className="row g-3 mt-1">

      <div className="col-6">
        <div className="p-3 rounded-3 bg-light">
          <small className="text-muted d-block">
            User Phone
          </small>
          <span className="fw-semibold">
            {req.user?.phone}
          </span>
        </div>
      </div>

      <div className="col-6">
        <div className="p-3 rounded-3 bg-light">
          <small className="text-muted d-block">
            Worker Skill
          </small>
          <span className="fw-semibold">
            {req.worker?.skill}
          </span>
        </div>
      </div>

      <div className="col-12">
        <div className="p-3 rounded-3 bg-light">
          <small className="text-muted d-block">
            Problem Description
          </small>
          <span className="fw-semibold">
            {req.problemDescription}
          </span>
        </div>
      </div>

      <div className="col-12">
        <div className="p-3 rounded-3 bg-light">
          <small className="text-muted d-block">
            Preferred Date
          </small>
          <span className="fw-semibold">
            {new Date(req.preferredDate).toLocaleDateString()}
          </span>
        </div>
      </div>

    </div>

  </div>
</div>



          ))}
        </div>
      )}

    </DashboardLayout>
  );
}

export default AdminRequests;
