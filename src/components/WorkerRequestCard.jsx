import api from "../api/axios";

function WorkerRequestCard({ request, showActions, onAction }) {

  const acceptRequest = async () => {
    try {
      await api.patch(`/worker/request/${request._id}/accept`);
      onAction && onAction();
    } catch {
      alert("Accept failed");
    }
  };

  const rejectRequest = async () => {
    try {
      await api.patch(`/worker/request/${request._id}/reject`);
      onAction && onAction();
    } catch {
      alert("Reject failed");
    }
  };

  const completeRequest = async () => {
    try {
      await api.patch(`/worker/request/${request._id}/complete`);
      onAction && onAction();
    } catch {
      alert("Complete failed");
    }
  };

  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">

        <h6 className="fw-bold">{request.user?.name}</h6>

        <p><b>Problem:</b> {request.problemDescription}</p>
        <p><b>City:</b> {request.location?.city}</p>
        <p>
          <b>Date:</b>{" "}
          {new Date(request.preferredDate).toLocaleDateString()}
        </p>

        <span className={`badge ${
          request.status === "pending"
            ? "bg-warning text-dark"
            : request.status === "accepted"
            ? "bg-primary"
            : request.status === "completed"
            ? "bg-success"
            : "bg-danger"
        }`}>
          {request.status}
        </span>

        {/* Actions */}
        {request.status === "pending" && (
          <div className="d-flex gap-2 mt-3">
            <button className="btn btn-success btn-sm" onClick={acceptRequest}>
              Accept
            </button>
            <button className="btn btn-danger btn-sm" onClick={rejectRequest}>
              Reject
            </button>
          </div>
        )}

        {request.status === "accepted" && (
          <button
            className="btn btn-primary btn-sm mt-3"
            onClick={completeRequest}
          >
            Mark as Completed
          </button>
        )}

      </div>
    </div>
  );
}

export default WorkerRequestCard;