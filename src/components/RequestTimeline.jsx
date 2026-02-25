function RequestTimeline({ request }) {
  const steps = [
    { key: "pending", label: "Requested", date: request.createdAt },
    { key: "accepted", label: "Accepted", date: request.acceptedAt },
    { key: "completed", label: "Completed", date: request.completedAt },
  ];

  const getStepIndex = () => {
    if (request.status === "pending") return 0;
    if (request.status === "accepted") return 1;
    if (request.status === "completed") return 2;
    if (request.status === "rejected") return 1;
    return 0;
  };

  const activeIndex = getStepIndex();
  const progressWidth = (activeIndex / (steps.length - 1)) * 100;

  return (
    <div style={{ marginTop: "25px" }}>

      {/* PROGRESS BAR BACKGROUND */}
      <div
        style={{
          position: "relative",
          height: "6px",
          background: "#e2e8f0",
          borderRadius: "20px",
          marginBottom: "35px"
        }}
      >
        {/* ANIMATED PROGRESS */}
        <div
          style={{
            height: "100%",
            width: `${progressWidth}%`,
            background: "linear-gradient(90deg,#6366f1,#4f46e5)",
            borderRadius: "20px",
            transition: "width 0.6s ease"
          }}
        />
      </div>

      {/* STEPS */}
      <div className="d-flex justify-content-between position-relative">
        {steps.map((step, index) => {
          const isActive = index <= activeIndex;
          const isCurrent = index === activeIndex;

          return (
            <div
              key={step.key}
              className="text-center"
              style={{
                width: "33%",
                position: "relative"
              }}
            >
              {/* CIRCLE */}
              <div
                style={{
                  width: "28px",
                  height: "28px",
                  margin: "0 auto",
                  borderRadius: "50%",
                  background: isActive
                    ? "linear-gradient(135deg,#6366f1,#4f46e5)"
                    : "#e2e8f0",
                  color: isActive ? "white" : "#94a3b8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                  fontWeight: "600",
                  boxShadow: isCurrent
                    ? "0 0 0 6px rgba(99,102,241,0.15)"
                    : "none",
                  transition: "0.3s ease"
                }}
              >
                {index + 1}
              </div>

              {/* LABEL */}
              <div
                style={{
                  marginTop: "12px",
                  fontWeight: "600",
                  fontSize: "13px",
                  color: isActive ? "#1e293b" : "#94a3b8"
                }}
              >
                {step.label}
              </div>

              {/* DATE */}
              {step.date && (
                <div
                  style={{
                    fontSize: "12px",
                    color: "#64748b",
                    marginTop: "4px"
                  }}
                >
                  {new Date(step.date).toLocaleDateString()}
                </div>
              )}

              {/* REJECTED STATUS SPECIAL */}
              {request.status === "rejected" &&
                step.key === "accepted" && (
                  <div
                    style={{
                      marginTop: "6px",
                      fontSize: "12px",
                      color: "#dc2626",
                      fontWeight: "600"
                    }}
                  >
                    Rejected
                  </div>
                )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RequestTimeline;
