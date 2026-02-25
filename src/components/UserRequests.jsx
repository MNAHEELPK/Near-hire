import { useEffect, useState } from "react";
import api from "../api/axios";
import RequestTimeline from "../components/RequestTimeline";
import { StarFill } from "react-bootstrap-icons";

const statuses = ["pending", "accepted", "completed", "rejected", "cancelled"];

function UserRequests() {
  const [requests, setRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("pending");
  const [loading, setLoading] = useState(true);

  const [ratingData, setRatingData] = useState({
    requestId: null,
    rating: 0,
    review: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [successId, setSuccessId] = useState(null);

  useEffect(() => {
    fetchRequests();
    const interval = setInterval(fetchRequests, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get("/user/my-requests");
      setRequests(res.data || []);
      setLoading(false);
    } catch {
      alert("Failed to load requests");
    }
  };

  const cancelRequest = async (id) => {
    try {
      await api.patch(`/user/request/${id}/cancel`);
      fetchRequests();
    } catch (err) {
      alert(err.response?.data?.message || "Cancel failed");
    }
  };

  const submitRating = async () => {
    if (!ratingData.requestId || ratingData.rating === 0) return;

    try {
      setSubmitting(true);

      await api.post(
        `/user/request/${ratingData.requestId}/rate`,
        {
          rating: ratingData.rating,
          review: ratingData.review,
        }
      );

      setSuccessId(ratingData.requestId);

      setRatingData({
        requestId: null,
        rating: 0,
        review: "",
      });

      fetchRequests();

      setTimeout(() => {
        setSuccessId(null);
      }, 2500);

    } catch (err) {
      alert(err.response?.data?.message || "Rating failed");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredRequests = requests.filter(
    (req) => req.status === activeTab
  );

  if (loading)
    return <p className="text-center mt-5">Loading your requests...</p>;

  return (
    <div className="container mt-4">
      <h3 className="mb-4">My Requests</h3>

      {/* STATUS TABS */}
      <div className="d-flex gap-2 mb-4 flex-wrap">
        {statuses.map((status) => (
          <button
            key={status}
            className={`btn ${
              activeTab === status
                ? "btn-primary"
                : "btn-outline-primary"
            } btn-sm`}
            onClick={() => setActiveTab(status)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {filteredRequests.map((req) => (
        <div key={req._id} className="card mb-4 p-4 shadow-sm rounded-4">

          <h5 className="fw-bold">{req.worker?.name}</h5>

          <RequestTimeline request={req} />

          {/* CANCEL */}
          {req.status === "pending" && (
            <button
              className="btn btn-outline-danger btn-sm mt-2"
              onClick={() => cancelRequest(req._id)}
            >
              Cancel Request
            </button>
          )}

          {/* ⭐ RATING SECTION */}
          {req.status === "completed" && !req.rating && (
            <div className="mt-4">

              <h6 className="mb-3">Rate this service</h6>

              {/* STAR RATING */}
              <div className="d-flex gap-2 mb-3">
                {[1, 2, 3, 4, 5].map((num) => (
                  <StarFill
                    key={num}
                    size={28}
                    style={{
                      cursor: "pointer",
                      transition: "0.2s",
                      color:
                        ratingData.requestId === req._id &&
                        ratingData.rating >= num
                          ? "#f59e0b"
                          : "#cbd5e1",
                      transform:
                        ratingData.rating === num
                          ? "scale(1.2)"
                          : "scale(1)",
                    }}
                    onClick={() =>
                      setRatingData({
                        requestId: req._id,
                        rating: num,
                        review: ratingData.review,
                      })
                    }
                  />
                ))}
              </div>

              <textarea
                className="form-control mb-3"
                placeholder="Write a review"
                value={
                  ratingData.requestId === req._id
                    ? ratingData.review
                    : ""
                }
                onChange={(e) =>
                  setRatingData({
                    requestId: req._id,
                    rating: ratingData.rating,
                    review: e.target.value,
                  })
                }
              />

              <button
                className="btn btn-primary d-flex align-items-center gap-2"
                disabled={
                  submitting ||
                  ratingData.requestId !== req._id ||
                  ratingData.rating === 0
                }
                onClick={submitRating}
              >
                {submitting &&
                ratingData.requestId === req._id ? (
                  <>
                    <span className="spinner-border spinner-border-sm"></span>
                    Submitting...
                  </>
                ) : (
                  "Submit Rating"
                )}
              </button>
            </div>
          )}

          {/* ✅ SUCCESS ANIMATION */}
          {successId === req._id && (
            <div className="mt-3 text-success fw-bold d-flex align-items-center gap-2 fade-in">
              <div className="checkmark"></div>
              Rating submitted successfully!
            </div>
          )}

          {req.status === "completed" && req.rating && (
            <p className="text-success mt-3">
              You rated this service {req.rating} ⭐
            </p>
          )}
        </div>
      ))}

      {/* ANIMATION STYLES */}
      <style>{`
        .checkmark {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #22c55e;
          position: relative;
          animation: pop 0.4s ease-out;
        }

        .checkmark::after {
          content: '';
          position: absolute;
          left: 6px;
          top: 3px;
          width: 6px;
          height: 12px;
          border: solid white;
          border-width: 0 3px 3px 0;
          transform: rotate(45deg);
        }

        @keyframes pop {
          0% { transform: scale(0); }
          100% { transform: scale(1); }
        }

        .fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default UserRequests;
