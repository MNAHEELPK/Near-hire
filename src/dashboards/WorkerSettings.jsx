import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import {
  ArrowLeft,
  BriefcaseFill,
  GeoAltFill,
  SaveFill,
  ShieldLockFill,
  CheckCircleFill
} from "react-bootstrap-icons";

function WorkerSettings() {
  const [availability, setAvailability] = useState(true);
  const [skill, setSkill] = useState("");
  const [experience, setExperience] = useState("");
  const [location, setLocation] = useState({
    city: "",
    area: "",
    pincode: "",
  });

  const [showToast, setShowToast] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/worker/profile");
      const data = res.data;

      setAvailability(data.availability);
      setSkill(data.skill || "");
      setExperience(data.experience || "");
      setLocation(data.location || { city: "", area: "", pincode: "" });
    } catch {
      showSuccess("Failed to load profile");
    }
  };

  const showSuccess = (msg) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(false), 3000);
  };

  const updateAvailability = async () => {
    try {
      await api.patch("/worker/availability", {
        availability: !availability,
      });
      setAvailability(!availability);
      showSuccess("Availability updated successfully");
    } catch {
      showSuccess("Failed to update availability");
    }
  };

  const updateProfile = async () => {
    try {
      await api.patch("/worker/profile", {
        skill,
        experience: Number(experience),
        location,
      });
      showSuccess("Profile updated successfully");
    } catch {
      showSuccess("Failed to update profile");
    }
  };

  /* PROFILE COMPLETION CALCULATION */
  const completionFields = [
    skill,
    experience,
    location.city,
    location.area,
    location.pincode
  ];

  const completion =
    Math.round(
      (completionFields.filter(Boolean).length /
        completionFields.length) *
        100
    ) || 0;

  return (
    <DashboardLayout>

      {/* SUCCESS TOAST */}
      {showToast && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            background: "linear-gradient(90deg,#22c55e,#16a34a)",
            color: "white",
            padding: "15px 20px",
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
            zIndex: 9999,
            animation: "fadeIn 0.3s ease"
          }}
        >
          <CheckCircleFill className="me-2" />
          {showToast}
        </div>
      )}

      <button
        className="btn btn-outline-dark mb-4"
        onClick={() => navigate("/worker")}
      >
        <ArrowLeft className="me-2" />
        Back to Dashboard
      </button>

      {/* GLASS CONTAINER */}
      <div
        style={{
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderRadius: "25px",
          padding: "40px",
          boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
          border: "1px solid rgba(255,255,255,0.2)"
        }}
      >

        <h3 className="fw-bold mb-4 text-dark">Worker Settings</h3>

        {/* PROFILE COMPLETION */}
        <div className="mb-4">
          <div className="d-flex justify-content-between mb-2">
            <span>Profile Completion</span>
            <strong>{completion}%</strong>
          </div>

          <div
            style={{
              height: "8px",
              background: "#e5e7eb",
              borderRadius: "10px"
            }}
          >
            <div
              style={{
                width: `${completion}%`,
                height: "8px",
                borderRadius: "10px",
                background: "linear-gradient(90deg,#6366f1,#8b5cf6)",
                transition: "0.4s ease"
              }}
            />
          </div>
        </div>

        {/* AVAILABILITY SWITCH */}
        <div className="mb-4">
          <h5 className="mb-3">Availability</h5>

          <div
            onClick={updateAvailability}
            style={{
              width: "70px",
              height: "35px",
              borderRadius: "50px",
              background: availability
                ? "linear-gradient(90deg,#22c55e,#16a34a)"
                : "#d1d5db",
              cursor: "pointer",
              position: "relative",
              transition: "0.3s ease"
            }}
          >
            <div
              style={{
                width: "30px",
                height: "30px",
                background: "white",
                borderRadius: "50%",
                position: "absolute",
                top: "2.5px",
                left: availability ? "37px" : "3px",
                transition: "0.3s ease",
                boxShadow: "0 3px 10px rgba(0,0,0,0.3)"
              }}
            />
          </div>

          <small className="text-muted d-block mt-2">
            {availability ? "Currently Accepting Jobs" : "Not Accepting Jobs"}
          </small>
        </div>

        {/* PROFESSIONAL DETAILS */}
        <div className="mb-4">
          <h5 className="mb-3">
            <BriefcaseFill className="me-2 text-warning" />
            Professional Details
          </h5>

          <div className="row">
            <div className="col-md-6 mb-3">
              <input
                className="form-control"
                placeholder="Skill"
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
              />
            </div>

            <div className="col-md-6 mb-3">
              <input
                type="number"
                className="form-control"
                placeholder="Experience (Years)"
                value={experience}
                onChange={(e) =>
                  setExperience(Math.max(0, Number(e.target.value)))
                }
              />
            </div>
          </div>
        </div>

        {/* ADDRESS */}
        <div className="mb-4">
          <h5 className="mb-3">
            <GeoAltFill className="me-2 text-info" />
            Address Information
          </h5>

          <div className="row">
            <div className="col-md-4 mb-3">
              <input
                className="form-control"
                placeholder="City"
                value={location.city}
                onChange={(e) =>
                  setLocation({ ...location, city: e.target.value })
                }
              />
            </div>

            <div className="col-md-4 mb-3">
              <input
                className="form-control"
                placeholder="Area"
                value={location.area}
                onChange={(e) =>
                  setLocation({ ...location, area: e.target.value })
                }
              />
            </div>

            <div className="col-md-4 mb-3">
              <input
                className="form-control"
                placeholder="Pincode"
                value={location.pincode}
                onChange={(e) =>
                  setLocation({ ...location, pincode: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="d-flex gap-3 flex-wrap">
          <button
            className="btn btn-primary px-4"
            onClick={updateProfile}
          >
            <SaveFill className="me-2" />
            Save Profile
          </button>

          <button
            className="btn btn-outline-dark px-4"
            onClick={() => navigate("/worker/verification")}
          >
            <ShieldLockFill className="me-2" />
            Upload ID Proof
          </button>
        </div>

      </div>

    </DashboardLayout>
  );
}

export default WorkerSettings;
