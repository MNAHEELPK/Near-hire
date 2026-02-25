import { useState, useEffect } from "react";
import api from "../api/axios";

function RequestForm({ workerId, onClose }) {
  const [form, setForm] = useState({
    problemDescription: "",
    city: "",
    area: "",
    pincode: "",
    preferredDate: "",
  });

  const [loading, setLoading] = useState(false);

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  /* 🔥 AUTO HIDE TOAST */
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast((prev) => ({ ...prev, show: false }));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendRequest = async () => {
    try {
      setLoading(true);

      await api.post(
        `/user/request/${workerId}`,
        {
          problemDescription: form.problemDescription,
          location: {
            city: form.city,
            area: form.area,
            pincode: form.pincode,
          },
          preferredDate: form.preferredDate,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setToast({
        show: true,
        message: "Request sent successfully",
        type: "success",
      });

      setTimeout(() => {
        onClose();
      }, 1200);

    } catch {
      setToast({
        show: true,
        message: "Failed to send request",
        type: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* 🔥 MODAL BACKDROP */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(6px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1050,
          animation: "fadeIn 0.3s ease",
        }}
      >
        {/* 🔥 MODAL BOX */}
        <div
          style={{
            width: "100%",
            maxWidth: "520px",
            background: "white",
            borderRadius: "20px",
            padding: "35px",
            boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
            animation: "slideUp 0.4s ease",
          }}
        >
          {/* HEADER */}
          <div className="text-center mb-4">
            <h4 className="fw-bold mb-2">Send Service Request</h4>
            <p className="text-muted small mb-0">
              Provide details about your issue
            </p>
          </div>

          {/* FORM */}
          <textarea
            className="form-control mb-3"
            name="problemDescription"
            placeholder="Describe your problem..."
            rows="3"
            onChange={handleChange}
          />

          <div className="row g-3">
            <div className="col-md-6">
              <input
                className="form-control"
                name="city"
                placeholder="City"
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <input
                className="form-control"
                name="area"
                placeholder="Area"
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <input
                className="form-control"
                name="pincode"
                placeholder="Pincode"
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <input
                type="date"
                className="form-control"
                name="preferredDate"
                onChange={handleChange}
              />
            </div>
          </div>

          {/* BUTTONS */}
          <div className="d-flex gap-3 mt-4">
            <button
              className="btn btn-outline-secondary w-50 rounded-pill"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              className="btn btn-primary w-50 rounded-pill d-flex justify-content-center align-items-center"
              onClick={sendRequest}
              disabled={loading}
              style={{
                background:
                  "linear-gradient(135deg,#6366f1,#4f46e5)",
                border: "none",
              }}
            >
              {loading ? (
                <div
                  className="spinner-border spinner-border-sm text-light"
                  role="status"
                ></div>
              ) : (
                "Send Request"
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 🔥 TOAST */}
      {toast.show && (
        <div
          className="position-fixed top-0 end-0 p-3"
          style={{ zIndex: 9999 }}
        >
          <div
            className={`toast show align-items-center text-white bg-${toast.type} border-0`}
          >
            <div className="d-flex">
              <div className="toast-body">
                {toast.message}
              </div>
              <button
                type="button"
                className="btn-close btn-close-white me-2 m-auto"
                onClick={() =>
                  setToast((prev) => ({
                    ...prev,
                    show: false,
                  }))
                }
              ></button>
            </div>
          </div>
        </div>
      )}

      {/* 🔥 ANIMATION STYLE */}
      <style>
        {`
        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}
      </style>
    </>
  );
}

export default RequestForm;
