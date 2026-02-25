import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginRegister.css";
import api from "../api/axios";
import logo from "../assets/nearehire.png";

function LoginRegister() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (token && role) {
      if (role === "user") navigate("/user");
      if (role === "worker") navigate("/worker");
      if (role === "admin") navigate("/admin");
    }
  }, []);

  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState("user");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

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

  /* 🔥 VALIDATION FUNCTION */
  const validateRegister = () => {
    const { name, email, phone, password } = form;

    if (!name || !email || !phone || !password) {
      return "All fields are required";
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return "Invalid email format";
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      return "Phone number must be exactly 10 digits";
    }

    if (password.length < 8) {
      return "Password must be at least 8 characters";
    }

    return null;
  };

  /* 🔥 LOGIN */
  const handleLogin = async () => {
    if (!form.email || !form.password) {
      setToast({
        show: true,
        message: "Email and password required",
        type: "danger",
      });
      return;
    }

    try {
      const res = await api.post("/auth/login", {
        email: form.email,
        password: form.password,
        role,
      });

      const responseData = res.data.data || res.data;

      const token = responseData.token;
      const backendRole = responseData.role;
      const name = responseData.name;
      const email = responseData.email;

      if (!token || !backendRole) {
        setToast({
          show: true,
          message: "Invalid login response from server",
          type: "danger",
        });
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("role", backendRole);
      localStorage.setItem("name", name || "");
      localStorage.setItem("email", email || "");

      setToast({
        show: true,
        message: "Login successful",
        type: "success",
      });

      setTimeout(() => {
        navigate(`/${backendRole}`);
      }, 1000);

    } catch (err) {
      setToast({
        show: true,
        message: err.response?.data?.message || "Login failed",
        type: "danger",
      });
    }
  };

  /* 🔥 REGISTER */
  const handleRegister = async () => {
    const error = validateRegister();
    if (error) {
      setToast({
        show: true,
        message: error,
        type: "danger",
      });
      return;
    }

    try {
      await api.post("/auth/register", {
        role,
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });

      setToast({
        show: true,
        message: "Registered successfully. Please login.",
        type: "success",
      });

      setIsRegister(false);

    } catch (err) {
      setToast({
        show: true,
        message: err.response?.data?.message || "Registration failed",
        type: "danger",
      });
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card p-5">

        <div className="text-center mb-2">
          <img src={logo} alt="NearHire" style={{ height: "140px" }} />
        </div>

        <h2 className="text-center fw-bold mb-3">
          {isRegister ? "Create Account" : "Login"}
        </h2>

        <p className="text-center text-muted mb-4">
          {isRegister
            ? "Create your NearHire account"
            : "Welcome back, please login"}
        </p>

        <div className="text-center mb-4">
          <label className="fw-semibold d-block mb-2">Select Role</label>
          <div className="btn-group">
            <button
              type="button"
              className={`btn ${role === "user" ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setRole("user")}
            >
              User
            </button>

            <button
              type="button"
              className={`btn ${role === "worker" ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setRole("worker")}
            >
              Worker
            </button>

            {!isRegister && (
              <button
                type="button"
                className={`btn ${role === "admin" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setRole("admin")}
              >
                Admin
              </button>
            )}
          </div>
        </div>

        {isRegister && (
          <>
            <input
              className="form-control mb-3"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
            />
            <input
              className="form-control mb-3"
              name="phone"
              placeholder="Phone"
              onChange={handleChange}
            />
          </>
        )}

        <input
          className="form-control mb-3"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="password"
          className="form-control mb-4"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button
          className="btn btn-primary w-100 mb-3"
          onClick={isRegister ? handleRegister : handleLogin}
        >
          {isRegister ? "Register" : "Login"}
        </button>

        <div className="text-center">
          {isRegister ? (
            <>
              Already have an account?{" "}
              <button className="btn btn-link p-0" onClick={() => setIsRegister(false)}>
                Login
              </button>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <button className="btn btn-link p-0" onClick={() => setIsRegister(true)}>
                Register
              </button>
            </>
          )}
        </div>
      </div>

      {toast.show && (
        <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 9999 }}>
          <div className={`toast show align-items-center text-white bg-${toast.type} border-0`}>
            <div className="d-flex">
              <div className="toast-body">{toast.message}</div>
              <button
                type="button"
                className="btn-close btn-close-white me-2 m-auto"
                onClick={() => setToast((prev) => ({ ...prev, show: false }))}
              ></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LoginRegister;