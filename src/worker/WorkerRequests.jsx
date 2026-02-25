import { useEffect, useState } from "react";
import api from "../api/axios";

function WorkerRequests() {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    const res = await api.get("/worker/requests", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    setRequests(res.data);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateStatus = async (id, action) => {
    await api.patch(
      `/worker/request/${id}/${action}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    fetchRequests();
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Incoming Requests</h3>

      {requests.length === 0 && <p>No requests yet</p>}

      {requests.map((req) => (
        <div key={req._id} className="card mb-3">
          <div className="card-body">
            <h5>{req.user.name}</h5>
            <p><b>Phone:</b> {req.user.phone}</p>
            <p><b>Problem:</b> {req.problemDescription}</p>
            <p>
              <b>Location:</b>{" "}
              {req.location.city}, {req.location.area},{" "}
              {req.location.pincode}
            </p>
            <p>
              <b>Date:</b>{" "}
              {new Date(req.preferredDate).toLocaleDateString()}
            </p>

            <div className="d-flex gap-2">
              <button
                className="btn btn-success"
                onClick={() => updateStatus(req._id, "accept")}
              >
                Accept
              </button>

              <button
                className="btn btn-danger"
                onClick={() => updateStatus(req._id, "reject")}
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default WorkerRequests;