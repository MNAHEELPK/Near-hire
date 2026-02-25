import logo from "../assets/nearehire.png";
import {
  Facebook,
  Instagram,
  TwitterX,
  Linkedin,
  GeoAltFill,
  EnvelopeFill,
  TelephoneFill
} from "react-bootstrap-icons";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(90deg, #32859a, #2563eb)", // SAME AS NAVBAR
        color: "white",
        marginTop: "80px",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* TOP GLOW LINE */}
      <div
        style={{
          height: "3px",
          background: "linear-gradient(90deg,#60a5fa,#ffffff,#60a5fa)",
          opacity: 0.6
        }}
      />

      <div className="container py-5">

        <div className="row gy-5">

          {/* BRAND */}
          <div className="col-md-4">
            <div className="d-flex align-items-center mb-1">
              <img
                src={logo}
                alt="NearHire"
                style={{ height: "100px", marginRight: "12px" }}
              />
              <h4 className="fw-bold mb-0">NearHire</h4>
            </div>

            <p style={{ opacity: 0.85 }}>
              NearHire connects trusted professionals with customers
              quickly and securely. Book skilled workers instantly,
              anytime, anywhere.
            </p>

            <div className="d-flex gap-4 mt-4 fs-4">
              <Facebook className="footer-icon" />
              <Instagram className="footer-icon" />
              <TwitterX className="footer-icon" />
              <Linkedin className="footer-icon" />
            </div>
          </div>

          {/* COMPANY */}
          <div className="col-md-2">
            <h6 className="fw-semibold mb-4">Company</h6>
            <ul className="list-unstyled small footer-links">
              <li className="mb-3">
                <Link to="/user/about">About</Link>
              </li>
              <li className="mb-3">
                <Link to="/user/help">Help</Link>
              </li>
              <li className="mb-3">
                <Link to="/user/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* SERVICES */}
          <div className="col-md-3">
            <h6 className="fw-semibold mb-4">Services</h6>
            <ul className="list-unstyled small footer-links">
              <li className="mb-3">Plumbing</li>
              <li className="mb-3">Electrical</li>
              <li className="mb-3">Cleaning</li>
              <li className="mb-3">Painting</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-md-3">
            <h6 className="fw-semibold mb-4">Contact Info</h6>

            <div className="d-flex align-items-center gap-2 mb-3 small">
              <GeoAltFill />
              <span>Kochi, Kerala, India</span>
            </div>

            <div className="d-flex align-items-center gap-2 mb-3 small">
              <TelephoneFill />
              <span>+91 98765 43210</span>
            </div>

            <div className="d-flex align-items-center gap-2 small">
              <EnvelopeFill />
              <span>support@nearhire.com</span>
            </div>
          </div>

        </div>

        <hr style={{ opacity: 0.2, marginTop: "50px" }} />

        <div
          className="d-flex flex-column flex-md-row justify-content-between align-items-center small pt-3"
          style={{ opacity: 0.8 }}
        >
          <span>© 2026 NearHire. All rights reserved.</span>

          <div className="d-flex gap-4 mt-3 mt-md-0 footer-links">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>

      </div>

      {/* INLINE STYLE FOR HOVER EFFECTS */}
      <style>
        {`
          .footer-icon {
            cursor: pointer;
            transition: 0.3s ease;
          }

          .footer-icon:hover {
            transform: translateY(-4px) scale(1.15);
            color: #facc15;
          }

          .footer-links li,
          .footer-links span,
          .footer-links a {
            cursor: pointer;
            transition: 0.3s ease;
            text-decoration: none;
            color: white;
            opacity: 0.85;
          }

          .footer-links li:hover,
          .footer-links span:hover,
          .footer-links a:hover {
            opacity: 1;
            transform: translateX(4px);
            color: #facc15;
          }
        `}
      </style>

    </footer>
  );
}

export default Footer;
