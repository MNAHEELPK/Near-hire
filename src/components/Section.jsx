import RequestTimeline from "./RequestTimeline";
import {
  TelephoneFill,
  CheckCircleFill,
  XCircleFill,
  PersonFill,
  ClipboardCheckFill
} from "react-bootstrap-icons";

function Section({ title, data = [], onAccept, onReject, onComplete }) {
  return (
    <div style={{ marginBottom: "60px" }}>

      {/* SECTION HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 style={{ fontWeight: "700" }}>{title}</h4>
        <span
          style={{
            background: "#e2e8f0",
            padding: "6px 14px",
            borderRadius: "20px",
            fontSize: "13px",
            fontWeight: "500"
          }}
        >
          {data.length} Items
        </span>
      </div>

      {data.length === 0 ? (
        <div
          style={{
            padding: "40px",
            background: "#f8fafc",
            borderRadius: "15px",
            textAlign: "center",
            color: "#64748b"
          }}
        >
          No items available.
        </div>
      ) : (
        <div className="row g-4">
          {data.map((req) => (
            <div className="col-md-6" key={req._id}>
              <div
                style={{
                  background: "white",
                  borderRadius: "20px",
                  padding: "25px",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
                  transition: "0.3s ease"
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-6px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >

                {/* HEADER */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <PersonFill />
                    <h6 className="fw-bold mb-0">
                      {req.user?.name}
                    </h6>
                  </div>

                  <div
                    style={{
                      padding: "5px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: "600",
                      background:
                        req.status === "pending"
                          ? "#fef3c7"
                          : req.status === "accepted"
                          ? "#dbeafe"
                          : req.status === "completed"
                          ? "#dcfce7"
                          : req.status === "rejected"
                          ? "#fee2e2"
                          : "#e2e8f0",
                      color:
                        req.status === "pending"
                          ? "#b45309"
                          : req.status === "accepted"
                          ? "#1d4ed8"
                          : req.status === "completed"
                          ? "#166534"
                          : req.status === "rejected"
                          ? "#991b1b"
                          : "#475569"
                    }}
                  >
                    {req.status.toUpperCase()}
                  </div>
                </div>

                {/* DETAILS */}
                <div className="small text-muted mb-2">
                  <TelephoneFill className="me-2" />
                  {req.user?.phone}
                </div>

                <div className="small text-muted mb-3">
                  {req.problemDescription}
                </div>

                {/* TIMELINE */}
                <div className="mb-3">
                  <RequestTimeline request={req} />
                </div>

                {/* ACTIONS */}
                {req.status === "pending" && onAccept && onReject && (
                  <div className="d-flex gap-2 mt-3">
                    <button
                      className="btn btn-success btn-sm d-flex align-items-center gap-2"
                      onClick={() => onAccept(req._id)}
                    >
                      <CheckCircleFill />
                      Accept
                    </button>

                    <button
                      className="btn btn-outline-danger btn-sm d-flex align-items-center gap-2"
                      onClick={() => onReject(req._id)}
                    >
                      <XCircleFill />
                      Reject
                    </button>
                  </div>
                )}

                {req.status === "accepted" && onComplete && (
                  <button
                    className="btn btn-primary btn-sm mt-3 d-flex align-items-center gap-2"
                    onClick={() => onComplete(req._id)}
                  >
                    <ClipboardCheckFill />
                    Mark Completed
                  </button>
                )}

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Section;
