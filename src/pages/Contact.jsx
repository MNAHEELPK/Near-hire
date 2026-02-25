import {
  GeoAltFill,
  TelephoneFill,
  EnvelopeFill,
  ClockFill,
  Whatsapp,
  Facebook,
  Instagram,
  TwitterX,
  ArrowLeft,
  QuestionCircleFill
} from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import Footer from "../components/Footer";

function Contact() {
  const navigate = useNavigate();

  return (
    <>
      <DashboardLayout title="Contact Us">

        {/* 🔙 BACK BUTTON */}
        <div className="mb-4">
          <button
            className="btn btn-outline-primary rounded-pill px-4"
            onClick={() => navigate("/user")}
          >
            <ArrowLeft className="me-2" />
            Back to Home
          </button>
        </div>

        {/* HERO */}
        <section
          className="text-white p-5 rounded shadow-sm mb-5"
          style={{
            background: "linear-gradient(135deg,#6366f1,#4f46e5)"
          }}
        >
          <h2 className="fw-bold mb-2">Let’s Connect</h2>
          <p className="opacity-75 mb-0">
            We're here to support you 24/7. Reach out anytime.
          </p>
        </section>

        <div className="row g-4">

          {/* CONTACT DETAILS */}
          <div className="col-md-5">
            <div className="p-4 bg-white rounded shadow-sm h-100">

              <h5 className="fw-bold mb-4">Contact Information</h5>

              <div className="mb-3 d-flex align-items-center gap-3">
                <GeoAltFill className="text-primary" />
                <span>Kochi, Kerala, India</span>
              </div>

              <div className="mb-3 d-flex align-items-center gap-3">
                <TelephoneFill className="text-success" />
                <span>+91 98765 43210</span>
              </div>

              <div className="mb-3 d-flex align-items-center gap-3">
                <EnvelopeFill className="text-danger" />
                <span>support@nearhire.com</span>
              </div>

              <div className="mb-4 d-flex align-items-center gap-3">
                <ClockFill className="text-warning" />
                <span>Mon – Sat | 9:00 AM – 7:00 PM</span>
              </div>

              <hr />

              {/* QUICK ACTIONS */}
              <div className="d-grid gap-2">
                <a
                  href="tel:+919876543210"
                  className="btn btn-primary rounded-pill"
                >
                  Call Now
                </a>

                <a
                  href="mailto:support@nearhire.com"
                  className="btn btn-outline-primary rounded-pill"
                >
                  Send Email
                </a>

                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-success rounded-pill"
                >
                  <Whatsapp className="me-2" />
                  WhatsApp Us
                </a>
              </div>

              {/* SOCIAL MEDIA */}
              <div className="mt-4">
                <h6 className="fw-semibold mb-3">Follow Us</h6>
                <div className="d-flex gap-3 fs-5">
                  <Facebook className="text-primary" />
                  <Instagram className="text-danger" />
                  <TwitterX />
                </div>
              </div>

            </div>
          </div>

          {/* GOOGLE MAP */}
          <div className="col-md-7">
            <div className="rounded shadow-sm overflow-hidden">
              <iframe
                title="NearHire Location"
                src="https://www.google.com/maps?q=Kochi,Kerala,India&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

        </div>

        {/* FAQ SECTION */}
        <section className="mt-5">
          <h4 className="fw-bold mb-4 text-center">
            <QuestionCircleFill className="me-2 text-primary" />
            Frequently Asked Questions
          </h4>

          <div className="accordion" id="faqAccordion">

            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faq1"
                >
                  How do I book a worker?
                </button>
              </h2>
              <div
                id="faq1"
                className="accordion-collapse collapse"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  Search by skill and city, select a worker, and send a request.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faq2"
                >
                  Are workers verified?
                </button>
              </h2>
              <div
                id="faq2"
                className="accordion-collapse collapse"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  Yes, all workers undergo identity verification before approval.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faq3"
                >
                  What if I face issues with a booking?
                </button>
              </h2>
              <div
                id="faq3"
                className="accordion-collapse collapse"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  Contact support immediately via phone or WhatsApp.
                </div>
              </div>
            </div>

          </div>
        </section>

      </DashboardLayout>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          background: "#25D366",
          color: "white",
          borderRadius: "50%",
          width: "60px",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
          zIndex: 999
        }}
      >
        <Whatsapp size={28} />
      </a>

      <Footer />
    </>
  );
}

export default Contact;
