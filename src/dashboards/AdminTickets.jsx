import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../components/DashboardLayout";
import { useNavigate } from "react-router-dom";


function AdminTickets() {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const res = await api.get("/support");
      setTickets(res.data.data || []);
    } catch {
      alert("Failed to load tickets");
    } finally {
      setLoading(false);
    }
  };

  const resolveTicket = async (id) => {
    try {
      await api.patch(`/support/${id}/resolve`);
      fetchTickets();
    } catch {
      alert("Failed to resolve ticket");
    }
  };

  return (
  <DashboardLayout title="Support Management">

    {/* 🔙 BACK BUTTON */}
    <div className="mb-4">
      <button
        className="btn btn-outline-dark rounded-pill px-4"
        onClick={() => navigate("/admin")}
      >
        ← Back to Dashboard
      </button>
    </div>

    {/* 🔥 HEADER OVERVIEW BAR */}
    <div
      className="p-4 rounded-4 shadow-lg mb-5 text-white"
      style={{
        background: "linear-gradient(135deg,#1e293b,#0f172a)"
      }}
    >
      <div className="d-flex justify-content-between align-items-center flex-wrap">
        <div>
          <h4 className="fw-bold mb-1">Support Control Center</h4>
          <p className="opacity-75 mb-0">
            Monitor, review and resolve customer issues.
          </p>
        </div>

        <div className="d-flex gap-3 mt-3 mt-md-0">
          <span className="badge bg-warning text-dark fs-6 px-3 py-2">
            Open: {tickets.filter(t => t.status === "open").length}
          </span>

          <span className="badge bg-success fs-6 px-3 py-2">
            Resolved: {tickets.filter(t => t.status !== "open").length}
          </span>
        </div>
      </div>
    </div>

    {/* 🔄 LOADING */}
    {loading && (
      <div className="text-center py-5">
        <div className="spinner-border text-primary"></div>
        <p className="mt-3">Loading tickets...</p>
      </div>
    )}

    {/* 📭 EMPTY */}
    {!loading && tickets?.length === 0 && (
      <div className="text-center py-5">
        <h5 className="text-muted">No tickets found</h5>
      </div>
    )}

    {/* 🎫 TICKETS LIST */}
    {!loading && tickets?.map((ticket) => (
      <div
        key={ticket._id}
        className="card border-0 shadow-lg mb-4 rounded-4"
      >
        <div className="card-body p-4">

          {/* TOP ROW */}
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              <h5 className="fw-bold mb-1">{ticket.subject}</h5>
              <small className="text-muted">
                {ticket.raisedBy?.name} • {ticket.raisedBy?.email}
              </small>
            </div>

            <span
              className={`badge px-3 py-2 ${
                ticket.status === "open"
                  ? "bg-warning text-dark"
                  : "bg-success"
              }`}
            >
              {ticket.status.toUpperCase()}
            </span>
          </div>

          {/* DESCRIPTION */}
          <div
            className="p-3 rounded mb-3"
            style={{
              background: "#f8fafc",
              borderLeft: "4px solid #6366f1"
            }}
          >
            {ticket.description}
          </div>

          {/* ATTACHMENT */}
          {ticket.attachment && (
            <a
              href={`http://localhost:5000${ticket.attachment}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-secondary btn-sm rounded-pill me-2"
            >
              📎 View Attachment
            </a>
          )}

          {/* ACTION */}
          {ticket.status === "open" && (
            <button
              className="btn btn-success rounded-pill px-4"
              onClick={() => resolveTicket(ticket._id)}
            >
              Resolve Ticket
            </button>
          )}

        </div>
      </div>
    ))}

  </DashboardLayout>
);


}

export default AdminTickets;