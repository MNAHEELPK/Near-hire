import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";
import {
  ShieldCheck,
  ShieldExclamation,
  ClockHistory,
  Upload,
  CheckCircleFill,
  XCircleFill,
  ArrowLeft
} from "react-bootstrap-icons";

function WorkerVerification() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const fetchProfile = async () => {
    try {
      const res = await api.get("/worker/profile");
      const data = res.data.data || res.data;
      setProfile(data);
    } catch {
      showToast("Failed to load verification status");
    } finally {
      setLoading(false);
    }
  };

  const uploadProof = async () => {
    if (!file) {
      showToast("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("idProof", file);

    try {
      await api.post("/worker/upload-id", formData);
      showToast("ID uploaded successfully. Await admin verification.");
      fetchProfile();
    } catch {
      showToast("Upload failed");
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <p>Loading...</p>
      </DashboardLayout>
    );
  }

  const status = profile?.verification?.status || "not_submitted";

  const statusConfig = {
    verified: {
      color: "#22c55e",
      bg: "rgba(34,197,94,0.1)",
      icon: <ShieldCheck size={28} />
    },
    pending: {
      color: "#f59e0b",
      bg: "rgba(245,158,11,0.1)",
      icon: <ClockHistory size={28} />
    },
    rejected: {
      color: "#ef4444",
      bg: "rgba(239,68,68,0.1)",
      icon: <ShieldExclamation size={28} />
    },
    not_submitted: {
      color: "#64748b",
      bg: "rgba(100,116,139,0.1)",
      icon: <ShieldExclamation size={28} />
    }
  };

  const config = statusConfig[status];

  return (
    <DashboardLayout>

      {/* 🔙 BACK BUTTON */}
      <div className="mb-4">
        <button
          className="btn btn-outline-dark rounded-pill px-4"
          onClick={() => navigate("/worker/settings")}
        >
          <ArrowLeft className="me-2" />
          Back to Settings
        </button>
      </div>

      {/* TOAST */}
      {toast && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            background: "linear-gradient(90deg,#6366f1,#8b5cf6)",
            color: "white",
            padding: "14px 20px",
            borderRadius: "12px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            zIndex: 9999
          }}
        >
          {toast}
        </div>
      )}

      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto"
        }}
      >

        {/* STATUS CARD */}
        <div
          style={{
            background: config.bg,
            borderRadius: "20px",
            padding: "30px",
            marginBottom: "30px",
            border: `1px solid ${config.color}`
          }}
        >
          <div className="d-flex align-items-center mb-3" style={{ color: config.color }}>
            {config.icon}
            <h5 className="fw-bold ms-3 mb-0">
              Verification Status: {status.replace("_", " ").toUpperCase()}
            </h5>
          </div>

          {status === "verified" && (
            <p style={{ color: "#16a34a" }}>
              <CheckCircleFill className="me-2" />
              Your account has been verified successfully.
            </p>
          )}

          {status === "pending" && (
            <p style={{ color: "#b45309" }}>
              <ClockHistory className="me-2" />
              Your verification is currently under review.
            </p>
          )}

          {status === "rejected" && (
            <div style={{ color: "#b91c1c" }}>
              <XCircleFill className="me-2" />
              Verification rejected.
              <div className="mt-2">
                <strong>Reason:</strong><br />
                {profile.verification?.rejectionReason || "No reason provided"}
              </div>
            </div>
          )}

          {status === "not_submitted" && (
            <p className="text-muted">
              Please upload your ID proof to complete verification.
            </p>
          )}
        </div>

        {/* UPLOAD SECTION */}
        {status !== "verified" && (
          <div
            style={{
              background: "rgba(255,255,255,0.6)",
              backdropFilter: "blur(15px)",
              borderRadius: "20px",
              padding: "30px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
            }}
          >
            <h5 className="fw-bold mb-3">
              <Upload className="me-2" />
              Upload ID Proof
            </h5>

            <input
              type="file"
              className="form-control mb-4"
              onChange={(e) => setFile(e.target.files[0])}
            />

            <button
              className="btn btn-primary w-100"
              onClick={uploadProof}
              style={{
                background: "linear-gradient(90deg,#6366f1,#8b5cf6)",
                border: "none"
              }}
            >
              Upload Document
            </button>
          </div>
        )}

      </div>

    </DashboardLayout>
  );
}

export default WorkerVerification;