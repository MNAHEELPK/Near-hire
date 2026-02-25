import { useState } from "react";
import api from "../api/axios";
import {
  EnvelopeFill,
  ChatDotsFill,
  Paperclip,
  ShieldCheck,
  LightningFill,
  CheckCircleFill
} from "react-bootstrap-icons";

function SupportForm() {
  const [form, setForm] = useState({
    subject: "",
    description: "",
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);
  const [ticketStatus, setTicketStatus] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitTicket = async () => {
    if (!form.subject || !form.description) {
      alert("All fields required");
      return;
    }

    const formData = new FormData();
    formData.append("subject", form.subject);
    formData.append("description", form.description);
    if (file) formData.append("attachment", file);

    try {
      setLoading(true);
      await api.post("/support", formData);

      setLoading(false);
      setToast(true);
      setTicketStatus("Submitted");

      setForm({ subject: "", description: "" });
      setFile(null);

      setTimeout(() => setToast(false), 3000);
    } catch (err) {
      setLoading(false);
      alert(err.response?.data?.message || "Failed to submit ticket");
    }
  };

  return (
    <div
      style={{
        marginTop: "80px",
        borderRadius: "25px",
        overflow: "hidden",
        boxShadow: "0 40px 80px rgba(0,0,0,0.08)",
        background: "white",
        position: "relative"
      }}
    >
      <div className="row g-0">

        {/* LEFT INFO PANEL */}
        <div
          className="col-md-5"
          style={{
            background: "linear-gradient(135deg,#6366f1,#4f46e5)",
            color: "white",
            padding: "50px"
          }}
        >
          <h3 className="fw-bold mb-3">
            <ChatDotsFill className="me-2" />
            Need Help?
          </h3>

          <p style={{ opacity: 0.9 }}>
            Our support team responds quickly and securely.
          </p>

          <div className="mt-4 small">
            <p><LightningFill className="me-2" /> Fast Response</p>
            <p><ShieldCheck className="me-2" /> Secure & Private</p>
          </div>

          {ticketStatus && (
            <div
              style={{
                marginTop: "30px",
                background: "rgba(255,255,255,0.2)",
                padding: "10px 15px",
                borderRadius: "10px"
              }}
            >
              Ticket Status: <strong>{ticketStatus}</strong>
            </div>
          )}
        </div>

        {/* RIGHT FORM */}
        <div className="col-md-7 p-5">

          <h4 className="fw-bold mb-4">Raise Support Ticket</h4>

          {/* SUBJECT */}
          <div style={{ position: "relative", marginBottom: "20px" }}>
            <EnvelopeFill
              style={{
                position: "absolute",
                left: "15px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#6366f1"
              }}
            />
            <input
              className="form-control"
              placeholder="Subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              style={{
                paddingLeft: "45px",
                height: "50px",
                borderRadius: "12px",
                transition: "0.3s",
                boxShadow: "none"
              }}
              onFocus={(e) =>
                (e.target.style.boxShadow =
                  "0 0 0 3px rgba(99,102,241,0.2)")
              }
              onBlur={(e) =>
                (e.target.style.boxShadow = "none")
              }
            />
          </div>

          {/* DESCRIPTION */}
          <div style={{ position: "relative", marginBottom: "20px" }}>
            <ChatDotsFill
              style={{
                position: "absolute",
                left: "15px",
                top: "20px",
                color: "#6366f1"
              }}
            />
            <textarea
              className="form-control"
              placeholder="Describe your issue"
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              style={{
                paddingLeft: "45px",
                borderRadius: "12px",
                transition: "0.3s"
              }}
              onFocus={(e) =>
                (e.target.style.boxShadow =
                  "0 0 0 3px rgba(99,102,241,0.2)")
              }
              onBlur={(e) =>
                (e.target.style.boxShadow = "none")
              }
            />
          </div>

          {/* FILE UPLOAD */}
          <div
            style={{
              border: "2px dashed #cbd5e1",
              borderRadius: "12px",
              padding: "20px",
              marginBottom: "25px"
            }}
          >
            <Paperclip className="me-2 text-muted" />
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            onClick={submitTicket}
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "12px",
              background: "linear-gradient(90deg,#6366f1,#4f46e5)",
              border: "none",
              color: "white",
              fontWeight: "600",
              boxShadow: "0 10px 25px rgba(99,102,241,0.4)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px"
            }}
          >
            {loading ? (
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  border: "3px solid white",
                  borderTop: "3px solid transparent",
                  borderRadius: "50%",
                  animation: "spin 1s linear infinite"
                }}
              />
            ) : (
              "Submit Ticket"
            )}
          </button>

        </div>
      </div>

      {/* SUCCESS TOAST */}
      {toast && (
        <div
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            background: "#16a34a",
            color: "white",
            padding: "12px 20px",
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            animation: "slideIn 0.4s ease"
          }}
        >
          <CheckCircleFill className="me-2" />
          Ticket submitted successfully!
        </div>
      )}

      {/* ANIMATIONS */}
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }

          @keyframes slideIn {
            from { transform: translateX(50px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}

export default SupportForm;
