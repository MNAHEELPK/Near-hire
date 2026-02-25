import {
  StarFill,
  GeoAltFill,
  BriefcaseFill,
  PatchCheckFill,
  LightningFill
} from "react-bootstrap-icons";

function WorkerCard({ worker, onRequest }) {
  const isAvailable = worker.availability;

  return (
    <div
      style={{
        borderRadius: "18px",
        padding: "20px",
        background: "white",
        boxShadow: "0 15px 40px rgba(0,0,0,0.06)",
        transition: "0.3s ease",
        border: "1px solid #eef2f7"
      }}
      className="h-100"
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start"
        }}
      >
        <div style={{ display: "flex", gap: "15px" }}>
          {/* Avatar */}
          <div
            style={{
              width: "55px",
              height: "55px",
              borderRadius: "50%",
              background: "linear-gradient(135deg,#6366f1,#4f46e5)",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: "600"
            }}
          >
            {worker.name?.charAt(0)}
          </div>

          <div>
            <h6
              style={{
                margin: 0,
                fontWeight: "700",
                color: "#0f172a"
              }}
            >
              {worker.name}
              {worker.verified && (
                <PatchCheckFill
                  style={{
                    marginLeft: "6px",
                    color: "#2563eb"
                  }}
                />
              )}
            </h6>

            <div
              style={{
                fontSize: "14px",
                color: "#64748b",
                marginTop: "4px"
              }}
            >
              <BriefcaseFill className="me-1" />
              {worker.skill}
            </div>
          </div>
        </div>

        {/* Availability Badge */}
        <span
          style={{
            padding: "6px 12px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: "600",
            background: isAvailable
              ? "rgba(34,197,94,0.15)"
              : "rgba(239,68,68,0.15)",
            color: isAvailable ? "#16a34a" : "#dc2626"
          }}
        >
          {isAvailable ? "Available" : "Busy"}
        </span>
      </div>

      {/* INFO SECTION */}
      <div style={{ marginTop: "20px", fontSize: "14px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "8px"
          }}
        >
          <span style={{ color: "#64748b" }}>
            <BriefcaseFill className="me-1" />
            Experience
          </span>
          <strong>{worker.experience} yrs</strong>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "8px"
          }}
        >
          <span style={{ color: "#64748b" }}>
            <GeoAltFill className="me-1" />
            City
          </span>
          <strong>{worker.location?.city || "Not set"}</strong>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <span style={{ color: "#64748b" }}>
            <StarFill className="me-1 text-warning" />
            Rating
          </span>

          <strong>
            {worker.rating
              ? worker.rating.toFixed(1)
              : "No ratings"}
          </strong>
        </div>
      </div>

      {/* PERFORMANCE STRIP */}
      <div
        style={{
          marginTop: "18px",
          padding: "10px",
          borderRadius: "10px",
          background: "rgba(99,102,241,0.08)",
          fontSize: "13px",
          color: "#4f46e5",
          fontWeight: "500"
        }}
      >
        <LightningFill className="me-1" />
        Fast response & reliable service
      </div>

      {/* ACTIONS */}
      <div style={{ marginTop: "18px" }}>
        <button
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "10px",
            background: "linear-gradient(90deg,#6366f1,#4f46e5)",
            border: "none",
            color: "white",
            fontWeight: "600",
            transition: "0.3s ease"
          }}
          onClick={() => onRequest(worker)}
        >
          Send Service Request
        </button>
      </div>
    </div>
  );
}

export default WorkerCard;
