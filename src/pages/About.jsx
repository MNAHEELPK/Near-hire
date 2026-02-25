import DashboardLayout from "../components/DashboardLayout";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

function About() {
    const navigate = useNavigate();

  return (
    <>
      <DashboardLayout title="About NearHire">

        {/* HERO */}
<section
  className="text-white p-5 rounded shadow-sm mb-5"
  style={{
    background: "linear-gradient(135deg,#4f46e5,#6366f1)",
    position: "relative"
  }}
>

  {/* Back Button */}
  <button
    onClick={() => navigate(-1)}

    className="btn btn-light btn-sm mb-3"
    style={{
      borderRadius: "20px",
      fontWeight: "500"
    }}
  >
    ← Back to Home
  </button>

  <h2 className="fw-bold mb-3">About NearHire</h2>
  <p className="opacity-75 mb-0">
    Connecting trusted professionals with customers quickly,
    securely, and efficiently.
  </p>
</section>


        {/* MISSION & VISION */}
        <section className="mb-5">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="p-4 bg-white rounded shadow-sm h-100">
                <h5 className="fw-bold mb-3 text-primary">
                  Our Mission
                </h5>
                <p className="text-muted mb-0">
                  To make hiring local professionals simple, reliable,
                  and accessible for everyone. We aim to reduce the
                  stress of finding skilled workers by building trust
                  through verified profiles and transparent reviews.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-4 bg-white rounded shadow-sm h-100">
                <h5 className="fw-bold mb-3 text-success">
                  Our Vision
                </h5>
                <p className="text-muted mb-0">
                  To become the leading local service platform that
                  empowers workers and provides customers with
                  confidence and convenience in every booking.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="mb-5">
          <div className="row text-center">
            <div className="col-md-3">
              <div className="p-4 bg-light rounded shadow-sm">
                <h3 className="fw-bold text-primary">500+</h3>
                <p className="text-muted mb-0">Verified Workers</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-4 bg-light rounded shadow-sm">
                <h3 className="fw-bold text-success">1200+</h3>
                <p className="text-muted mb-0">Completed Jobs</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-4 bg-light rounded shadow-sm">
                <h3 className="fw-bold text-warning">4.8 ★</h3>
                <p className="text-muted mb-0">Customer Rating</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-4 bg-light rounded shadow-sm">
                <h3 className="fw-bold text-danger">24/7</h3>
                <p className="text-muted mb-0">Support</p>
              </div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="mb-5">
          <h4 className="fw-bold mb-4 text-center">
            Why Choose NearHire?
          </h4>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 bg-white rounded shadow-sm h-100">
                <h6 className="fw-semibold">
                  ✔ Verified Professionals
                </h6>
                <p className="text-muted small mb-0">
                  All workers are verified to ensure safety and
                  reliability.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 bg-white rounded shadow-sm h-100">
                <h6 className="fw-semibold">
                  ✔ Fast & Easy Booking
                </h6>
                <p className="text-muted small mb-0">
                  Request services within minutes and get instant
                  confirmations.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 bg-white rounded shadow-sm h-100">
                <h6 className="fw-semibold">
                  ✔ Transparent Reviews
                </h6>
                <p className="text-muted small mb-0">
                  Real ratings and feedback from genuine customers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="mb-5">
          <h4 className="fw-bold mb-4 text-center">
            How It Works
          </h4>

          <div className="row text-center">
            <div className="col-md-4">
              <div className="p-4 bg-light rounded shadow-sm h-100">
                <h6 className="fw-semibold">1. Search</h6>
                <p className="text-muted small mb-0">
                  Find workers based on skill and location.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 bg-light rounded shadow-sm h-100">
                <h6 className="fw-semibold">2. Book</h6>
                <p className="text-muted small mb-0">
                  Send your request and confirm the service.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 bg-light rounded shadow-sm h-100">
                <h6 className="fw-semibold">3. Get It Done</h6>
                <p className="text-muted small mb-0">
                  Relax while professionals complete your task.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center mb-5">
          <div className="p-5 rounded shadow text-white"
            style={{
              background: "linear-gradient(135deg,#1e3a8a,#2563eb)"
            }}
          >
            <h4 className="fw-bold mb-3">
              Ready to Book a Service?
            </h4>
            <p className="opacity-75 mb-4">
              Join thousands of happy customers today.
            </p>
            <button className="btn btn-light fw-semibold px-4">
              Get Started
            </button>
          </div>
        </section>

      </DashboardLayout>

      <Footer />
    </>
  );
}

export default About;
