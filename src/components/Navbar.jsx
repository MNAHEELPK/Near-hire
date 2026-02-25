import { useNavigate } from "react-router-dom";
import logo from "../assets/nearehire.png";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

 const name = localStorage.getItem("name") || "User";
const email = localStorage.getItem("email") || "";
const role = localStorage.getItem("role") || "";


  const logout = () => {
    localStorage.clear();
    navigate("/auth");
  };

  return (
    <nav className="nh-navbar">
      {/* LEFT */}
      <div className="nh-navbar-left">
        <img src={logo} alt="NearHire" className="nh-logo" />
        <span className="nh-brand">NearHire</span>
      </div>

      {/* RIGHT */}
      <div className="nh-navbar-right">
        <div className="nh-user-box">
          <div className="nh-avatar">
            {name?.charAt(0).toUpperCase()}
          </div>

          <div className="nh-user-info">
            <span className="nh-user-name">{name}</span>
            <span className="nh-user-email">{email}</span>
          </div>

          <span className={`nh-role-badge ${role}`}>
            {role}
          </span>
        </div>

        <button className="btn btn-outline-danger btn-sm" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;