function RequestTimeline({ request }) {
  const steps = [
    { key: "pending", label: "Requested" },
    { key: "accepted", label: "Accepted" },
    { key: "completed", label: "Completed" },
  ];

  const getStepStatus = (stepKey) => {
    if (request.status === "rejected" && stepKey === "accepted") {
      return "rejected";
    }

    if (request.status === stepKey) return "current";

    if (
      (stepKey === "pending") ||
      (stepKey === "accepted" && request.status === "completed")
    ) {
      return "done";
    }

    return "upcoming";
  };

  const getClass = (status) => {
    if (status === "done") return "bg-primary text-white";
    if (status === "current") return "bg-warning text-dark";
    if (status === "rejected") return "bg-danger text-white";
    return "bg-light text-muted border";
  };

  return (
    <div className="d-flex align-items-center justify-content-between mt-3">
      {steps.map((step, index) => {
        const status = getStepStatus(step.key);

        return (
          <div
            key={step.key}
            className="d-flex align-items-center flex-fill"
          >
            <div
              className={`px-3 py-2 rounded-pill small text-center ${getClass(status)}`}
              style={{ minWidth: "110px" }}
            >
              {step.label}
            </div>

            {index !== steps.length - 1 && (
              <div className="flex-fill border-top mx-2"></div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default RequestTimeline;