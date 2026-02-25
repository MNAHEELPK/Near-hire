import { useEffect, useState } from "react";
import api from "../api/axios";
import WorkerRequestCard from "../components/WorkerRequestCard";
import { useNavigate } from "react-router-dom";
import SupportForm from "../components/SupportForm";
import DashboardLayout from "../components/DashboardLayout";
import {
  PersonCircle,
  StarFill,
  ClockFill,
  CheckCircleFill,
  CashStack,
  LightningFill,
  GraphUpArrow,
  GearFill
} from "react-bootstrap-icons";

function WorkerDashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState("pending");

  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [profileRes, requestRes] = await Promise.all([
        api.get("/worker/profile"),
        api.get("/worker/requests"),
      ]);

      setProfile(profileRes.data);
      setRequests(requestRes.data || []);
      setLoading(false);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load data");
    }
  };

  const filteredRequests = requests.filter(r => r.status === activeTab);

  const stats = {
    pending: requests.filter(r => r.status === "pending").length,
    completed: requests.filter(r => r.status === "completed").length,
    earnings: requests
      .filter(r => r.status === "completed")
      .reduce((sum, r) => sum + (r.amount || 0), 0)
  };

  const performance =
    stats.completed + stats.pending === 0
      ? 0
      : Math.round(
          (stats.completed /
            (stats.completed + stats.pending)) *
            100
        );

  if (loading) return <p className="text-center mt-5">Loading...</p>;

  return (
    <DashboardLayout>

      {/* Modern Background Wrapper */}
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a, #1e293b)",
          padding: "30px",
          borderRadius: "25px",
          color: "white"
        }}
      >

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3 className="fw-bold">
              <PersonCircle className="me-2" />
              Welcome back, {profile?.name}
            </h3>
            <p style={{ opacity: 0.7 }}>
              Keep delivering excellence 🚀
            </p>
          </div>

          <button
            className="btn btn-light"
            onClick={() => navigate("/worker/settings")}
          >
            <GearFill className="me-2" />
            Settings
          </button>
        </div>

        {/* STATS */}
        <div className="row mb-4">

          <StatCard
            icon={<ClockFill size={26} />}
            title="Pending"
            value={stats.pending}
            bg="linear-gradient(135deg, #f59e0b, #f97316)"
          />

          <StatCard
            icon={<CheckCircleFill size={26} />}
            title="Completed"
            value={stats.completed}
            bg="linear-gradient(135deg, #10b981, #059669)"
          />

          <StatCard
            icon={<CashStack size={26} />}
            title="Earnings"
            value={`₹ ${stats.earnings}`}
            bg="linear-gradient(135deg, #6366f1, #8b5cf6)"
          />

        </div>

        {/* PERFORMANCE BAR */}
        <div
          className="p-4 mb-4"
          style={{
            background: "rgba(255,255,255,0.08)",
            borderRadius: "18px"
          }}
        >
          <div className="d-flex justify-content-between mb-2">
            <span>
              <GraphUpArrow className="me-2" />
              Performance Score
            </span>
            <strong>{performance}%</strong>
          </div>

          <div
            style={{
              height: "8px",
              background: "rgba(255,255,255,0.2)",
              borderRadius: "10px"
            }}
          >
            <div
              style={{
                width: `${performance}%`,
                height: "8px",
                borderRadius: "10px",
                background: "linear-gradient(90deg, #22d3ee, #3b82f6)",
                transition: "0.4s ease"
              }}
            />
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="d-flex gap-3 flex-wrap mb-4">
          <button className="btn btn-outline-light">
            <LightningFill className="me-2" />
            Boost Profile
          </button>

          <button className="btn btn-outline-light">
            <StarFill className="me-2" />
            View Reviews
          </button>
        </div>

      </div>

      {/* REQUESTS SECTION */}
      <div className="mt-4">

        <div className="mb-4 d-flex gap-2 flex-wrap">
          {["pending", "accepted", "completed", "rejected"].map((tab) => (
            <button
              key={tab}
              className={`btn ${
                activeTab === tab
                  ? "btn-dark"
                  : "btn-outline-dark"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>

        {filteredRequests.length === 0 ? (
          <div className="text-center p-4 border rounded">
            No {activeTab} requests
          </div>
        ) : (
          filteredRequests.map((req) => (
            <WorkerRequestCard
              key={req._id}
              request={req}
              showActions={req.status === "pending"}
              onAction={fetchData}
            />
          ))
        )}

      </div>

      <SupportForm />

    </DashboardLayout>
  );
}

function StatCard({ icon, title, value, bg }) {
  return (
    <div className="col-md-4 mb-3">
      <div
        style={{
          background: bg,
          borderRadius: "20px",
          padding: "20px",
          color: "white",
          boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
          transition: "0.3s ease"
        }}
      >
        <div className="mb-2">{icon}</div>
        <h5 className="fw-bold">{value}</h5>
        <small>{title}</small>
      </div>
    </div>
  );
}

export default WorkerDashboard;
