import Navbar from "./Navbar";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function DashboardLayout({ title, children }) {
  const location = useLocation();
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const breadcrumb = location.pathname
    .split("/")
    .filter(Boolean);

  return (
    <>
      <Navbar />

        <div
    style={{
      minHeight: "100vh",
      background: "#f1f5f9"
    }}
  >

      

        {/* CONTENT */}
        <div style={{ padding: "40px 60px" }}>
          <div
            style={{
              background: "rgba(255,255,255,0.95)",
              borderRadius: "20px",
              padding: "40px",
              boxShadow: "0 30px 60px rgba(0,0,0,0.15)",
              transition: "0.3s ease"
            }}
          >
            {children}
          </div>
        </div>

        {/* Keyframes */}
        <style>
          {`
            @keyframes gradientMove {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
          `}
        </style>

      </div>
    </>
  );
}

export default DashboardLayout;
