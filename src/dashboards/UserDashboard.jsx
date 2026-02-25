import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link, NavLink, useLocation } from "react-router-dom";

import WorkerCard from "../components/WorkerCard";
import RequestModel from "../components/RequestModel";
import UserRequests from "../components/UserRequests";
import Footer from "../components/Footer";
import DashbordLayout from "../components/DashboardLayout";
import TestimonialSlider from "../components/TestimonialSlider";

function UserDashboard() {
  const [workers, setWorkers] = useState([]);
  const [topWorkers, setTopWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [skill, setSkill] = useState("");
  const [city, setCity] = useState("");

  const [searchSkill, setSearchSkill] = useState("");
  const [searchCity, setSearchCity] = useState("");

  const [selectedWorker, setSelectedWorker] = useState(null);

  // 🔥 PAGINATION STATE
  const [currentPage, setCurrentPage] = useState(1);
  const workersPerPage = 3;

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [workersRes, topRes] = await Promise.all([
        api.get("/user/workers"),
        api.get("/user/top-rated"),
      ]);

      const workersData =
        workersRes.data?.data || workersRes.data || [];

      const topWorkersData =
        topRes.data?.data || topRes.data || [];

      setWorkers(Array.isArray(workersData) ? workersData : []);
      setTopWorkers(Array.isArray(topWorkersData) ? topWorkersData : []);

      setLoading(false);
    } catch (err) {
      console.error(err);
      alert("Failed to load dashboard");
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setSearchSkill(skill);
    setSearchCity(city);
    setCurrentPage(1); // reset to first page after search
  };

  const filteredWorkers = workers.filter((w) => {
    return (
      (!searchSkill ||
        w.skill?.toLowerCase().includes(searchSkill.toLowerCase())) &&
      (!searchCity ||
        w.location?.city?.toLowerCase().includes(searchCity.toLowerCase()))
    );
  });

  // 🔥 PAGINATION LOGIC
  const indexOfLastWorker = currentPage * workersPerPage;
  const indexOfFirstWorker = indexOfLastWorker - workersPerPage;
  const currentWorkers = filteredWorkers.slice(
    indexOfFirstWorker,
    indexOfLastWorker
  );

  const totalPages = Math.ceil(filteredWorkers.length / workersPerPage);

  if (loading) {
    return (
      <DashbordLayout title="User Dashboard">
        <div className="text-center mt-5">
          <h5>Loading workers...</h5>
        </div>
      </DashbordLayout>
    );
  }

  return (
    <>
      <DashbordLayout title="User Dashboard">
{/* USER NAVIGATION */}
{/* 🔥 STYLISH USER NAVIGATION */}
<div className="d-flex justify-content-center mb-5">
  <div
    className="d-flex gap-3 p-2 rounded-pill shadow-sm"
    style={{
      background: "rgba(99,102,241,0.08)",
      backdropFilter: "blur(8px)"
    }}
  >
    <NavLink
      to="/user"
      className={({ isActive }) =>
        `btn rounded-pill px-4 fw-semibold ${
          isActive ? "btn-primary text-white shadow" : "btn-light"
        }`
      }
    >
      Home
    </NavLink>

    <NavLink
      to="/user/about"
      className={({ isActive }) =>
        `btn rounded-pill px-4 fw-semibold ${
          isActive ? "btn-primary text-white shadow" : "btn-light"
        }`
      }
    >
      About
    </NavLink>

    <NavLink
      to="/user/help"
      className={({ isActive }) =>
        `btn rounded-pill px-4 fw-semibold ${
          isActive ? "btn-primary text-white shadow" : "btn-light"
        }`
      }
    >
      Help
    </NavLink>
    <NavLink
  to="/user/contact"
  className={({ isActive }) =>
    `btn rounded-pill px-4 fw-semibold ${
      isActive ? "btn-primary text-white shadow" : "btn-light"
    }`
  }
>
  Contact
</NavLink>

  </div>
</div>


        {/* HERO SECTION */}
        <div className="hero-section text-white p-5 rounded shadow-sm mb-5">
<h2 
  style={{ fontFamily: '"Dancing Script", cursive' }} 
  className="fw-bold mb-2"
>            Find Trusted Workers Near You
          </h2>
          <p className="mb-4 opacity-75">
            Plumbers, electricians, cleaners — instantly
          </p>

          <div className="d-flex gap-3 flex-wrap">
            <input
              className="form-control"
              placeholder="Search by skill"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
            />

            <input
              className="form-control"
              placeholder="Search by city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />

            <button
              className="btn btn-light fw-bold px-4"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>
        </div>
        {/* FEATURED SERVICES */}
<section className="mb-5">
  <h4 className="fw-bold mb-4">Popular Categories</h4>

  <div
    className="d-flex gap-3 overflow-auto pb-2"
    style={{
      scrollBehavior: "smooth"
    }}
  >
    {[
      "Plumber",
      "Electrician",
      "Cleaner",
      "Painter",
      "Driver",
      "Babysitter",
    ].map((service) => (
      <div
        key={service}
        onClick={() => {
          setSkill(service);
          setSearchSkill(service);
          setCurrentPage(1);
        }}
        className="px-4 py-3 rounded-pill fw-semibold text-center"
        style={{
          minWidth: "160px",
          cursor: "pointer",
          background: "linear-gradient(135deg,#6366f1,#4f46e5)",
          color: "white",
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
          transition: "0.3s ease"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-5px)";
          e.currentTarget.style.boxShadow =
            "0 15px 35px rgba(0,0,0,0.25)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow =
            "0 10px 25px rgba(0,0,0,0.15)";
        }}
      >
        {service}
      </div>
    ))}
  </div>
</section>


        {/* AVAILABLE WORKERS */}
        <section className="mb-5">
          <h4 className="mb-4">Available Workers</h4>

          {currentWorkers.length === 0 ? (
            <p>No workers found.</p>
          ) : (
            <>
              <div className="row g-4">
                {currentWorkers.map((w) => (
                  <div key={w._id} className="col-md-4">
                    <WorkerCard
                      worker={w}
                      onRequest={setSelectedWorker}
                    />
                  </div>
                ))}
              </div>

              {/* 🔥 PAGINATION CONTROLS */}
              <div className="d-flex justify-content-center mt-4 gap-2">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    className={`btn ${
                      currentPage === i + 1
                        ? "btn-primary"
                        : "btn-outline-primary"
                    } btn-sm`}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </>
          )}
        </section>

        {/* TOP RATED */}
        <section className="mb-5">
          <h4 className="mb-4">⭐ Top Rated Workers</h4>
          <div className="row g-4">
            {topWorkers.map((w) => (
              <div key={w._id} className="col-md-4">
                <WorkerCard
                  worker={w}
                  onRequest={setSelectedWorker}
                />
              </div>
            ))}
          </div>
        </section>

        <TestimonialSlider />
        {/* TRUST STATS */}
<section className="mb-5">
  <div className="row text-center">
    <div className="col-md-3">
      <div className="p-4 bg-white rounded shadow-sm">
        <h3 className="fw-bold text-primary">500+</h3>
        <p className="mb-0 text-muted">Verified Workers</p>
      </div>
    </div>
    <div className="col-md-3">
      <div className="p-4 bg-white rounded shadow-sm">
        <h3 className="fw-bold text-success">1200+</h3>
        <p className="mb-0 text-muted">Jobs Completed</p>
      </div>
    </div>
    <div className="col-md-3">
      <div className="p-4 bg-white rounded shadow-sm">
        <h3 className="fw-bold text-warning">4.8 ★</h3>
        <p className="mb-0 text-muted">Average Rating</p>
      </div>
    </div>
    <div className="col-md-3">
      <div className="p-4 bg-white rounded shadow-sm">
        <h3 className="fw-bold text-danger">24/7</h3>
        <p className="mb-0 text-muted">Customer Support</p>
      </div>
    </div>
  </div>
</section>

{/* WHY CHOOSE US */}
<section className="mb-5">
  <div className="p-5 rounded shadow-sm text-white"
    style={{ background: "linear-gradient(135deg,#4f46e5,#6366f1)" }}
  >
    <h4 className="fw-bold mb-4 text-center">Why Choose NearHire?</h4>
    <div className="row text-center">
      <div className="col-md-4">
        <h6 className="fw-semibold">✔ Verified Workers</h6>
        <p className="small opacity-75">
          Background checked & trusted professionals.
        </p>
      </div>
      <div className="col-md-4">
        <h6 className="fw-semibold">✔ Fast Response</h6>
        <p className="small opacity-75">
          Quick booking and instant confirmations.
        </p>
      </div>
      <div className="col-md-4">
        <h6 className="fw-semibold">✔ Secure Payments</h6>
        <p className="small opacity-75">
          Safe and reliable transactions.
        </p>
      </div>
    </div>
  </div>
</section>



        <UserRequests />
        

      </DashbordLayout>

      <Footer />

      {selectedWorker && (
        <RequestModel
          worker={selectedWorker}
          onClose={() => setSelectedWorker(null)}
        />
      )}
    </>
  );
}

export default UserDashboard;
