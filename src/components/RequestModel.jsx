import { useState } from "react";
import api from "../api/axios";

function RequestModel({ worker, onClose }) {
  const [form, setForm] = useState({
    problemDescription: "",
    city: "",
    area: "",
    pincode: "",
    preferredDate: "",
  });

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitRequest = async () => {
    if (!form.problemDescription || !form.preferredDate) {
      setToast({
        show: true,
        message: "Please fill required fields",
        type: "danger",
      });
      return;
    }

    try {
      await api.post(`/user/request/${worker._id}`, {
        problemDescription: form.problemDescription,
        location: {
          city: form.city,
          area: form.area,
          pincode: form.pincode,
        },
        preferredDate: form.preferredDate,
      });

      setToast({
        show: true,
        message: "Request sent successfully",
        type: "success",
      });

      setTimeout(() => {
        onClose();
      }, 1200);

    } catch (err) {
      setToast({
        show: true,
        message:
          err.response?.data?.message || "Failed to send request",
        type: "danger",
      });
    }
  };

  return (
    <>
      {/* BACKDROP */}
      <div
        className="modal d-block"
        style={{
          background: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(4px)",
        }}
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div
            className="modal-content border-0 shadow-lg"
            style={{
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >

            {/* HEADER */}
            <div
              className="p-4 text-white"
              style={{
                background:
                  "linear-gradient(135deg,#4f46e5,#6366f1)",
              }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="fw-bold mb-0">
                  Request Service from {worker.name}
                </h5>
                <button
                  className="btn-close btn-close-white"
                  onClick={onClose}
                ></button>
              </div>
            </div>

            {/* BODY */}
            <div className="p-4 bg-light">

              <div className="row g-3">

                <div className="col-12">
                  <textarea
                    className="form-control rounded-3"
                    placeholder="Describe your problem"
                    name="problemDescription"
                    rows="3"
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    className="form-control rounded-3"
                    placeholder="City"
                    name="city"
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    className="form-control rounded-3"
                    placeholder="Area"
                    name="area"
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    className="form-control rounded-3"
                    placeholder="Pincode"
                    name="pincode"
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="date"
                    className="form-control rounded-3"
                    name="preferredDate"
                    onChange={handleChange}
                  />
                </div>

              </div>
            </div>

            {/* FOOTER */}
            <div className="p-3 bg-white d-flex justify-content-end gap-2">
              <button
                className="btn btn-outline-secondary rounded-pill px-4"
                onClick={onClose}
              >
                Cancel
              </button>

              <button
                className="btn text-white rounded-pill px-4"
                style={{
                  background:
                    "linear-gradient(135deg,#4f46e5,#6366f1)",
                }}
                onClick={submitRequest}
              >
                Send Request
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* TOAST */}
      {toast.show && (
        <div
          className="position-fixed top-0 end-0 p-3"
          style={{ zIndex: 9999 }}
        >
          <div
            className={`toast show text-white bg-${toast.type} border-0`}
          >
            <div className="d-flex">
              <div className="toast-body">
                {toast.message}
              </div>
              <button
                type="button"
                className="btn-close btn-close-white me-2 m-auto"
                onClick={() =>
                  setToast((prev) => ({ ...prev, show: false }))
                }
              ></button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default RequestModel;
