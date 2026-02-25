import { useNavigate } from "react-router-dom";
import DashbordLayout from "../components/DashboardLayout";
import Footer from "../components/Footer";
import SupportForm from "../components/SupportForm";
function Help() {
  const navigate = useNavigate();

  return (
    <>
      <DashbordLayout title="Help Center">

        {/* HERO */}
        <section
          className="text-white p-5 rounded shadow-sm mb-5"
          style={{
            background: "linear-gradient(135deg,#1e3a8a,#2563eb)"
          }}
        >
          <button
            onClick={() => navigate("/user")}
            className="btn btn-light btn-sm mb-3"
            style={{ borderRadius: "20px" }}
          >
            ← Back to Home
          </button>

          <h2 className="fw-bold mb-3">Help Center</h2>
          <p className="opacity-75 mb-0">
            We're here to help you with bookings, payments,
            and account issues.
          </p>
        </section>

        {/* FAQ SECTION */}
        <SupportForm />

        {/* CONTACT SUPPORT */}
        <section className="mb-5">
          <div className="p-5 bg-light rounded shadow-sm text-center">
            <h4 className="fw-bold mb-3">
              Still Need Help?
            </h4>
            <p className="text-muted mb-4">
              If your issue is not resolved, please contact support.
            </p>

            <button
              className="btn btn-primary px-4"
              onClick={() => navigate("/user/contact")}
            >
              Contact Support
            </button>
          </div>
        </section>

      </DashbordLayout>

      <Footer />
    </>
  );
}

export default Help;
