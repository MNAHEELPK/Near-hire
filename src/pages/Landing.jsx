import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/nearehire.png";
import "./Landing.css";

function Landing() {
  const navigate = useNavigate();
  const heroRef = useRef(null);

  const fullText = "Find Trusted Workers Near You";
  const [typedText, setTypedText] = useState("");
  const [count, setCount] = useState({
    workers: 0,
    customers: 0,
    cities: 0,
  });

  /* 🔐 Redirect if logged in */
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token && role) navigate(`/${role}`);
  }, []);

  /* ⌨️ Typing animation */
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, []);

  /* 📊 Counter animation */
  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += 5;
      setCount({
        workers: start,
        customers: start * 2,
        cities: Math.floor(start / 3),
      });
      if (start >= 500) clearInterval(interval);
    }, 20);
  }, []);

  /* 🖱 Parallax mouse movement */
  useEffect(() => {
    const move = (e) => {
      const x = (window.innerWidth / 2 - e.pageX) / 40;
      const y = (window.innerHeight / 2 - e.pageY) / 40;
      if (heroRef.current) {
        heroRef.current.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
      }
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="landing">

      {/* FLOATING SHAPES */}
      <div className="bg-shape shape1"></div>
      <div className="bg-shape shape2"></div>
      <div className="bg-shape shape3"></div>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <img src={logo} alt="NearHire" className="landing-logo" />

        <h1 className="typing">
          {typedText}
          <span className="cursor">|</span>
        </h1>

        <p>
          Skilled plumbers, electricians, cleaners — just a tap away.
        </p>

        <button
          className="cta-btn"
          onClick={() => navigate("/auth")}
        >
          Get Started
        </button>

        {/* 📊 STATS */}
        <div className="stats">
          <div>
            <h3>{count.workers}+</h3>
            <span>Workers</span>
          </div>
          <div>
            <h3>{count.customers}+</h3>
            <span>Customers</span>
          </div>
          <div>
            <h3>{count.cities}+</h3>
            <span>Cities</span>
          </div>
        </div>

        {/* ⬇ Scroll Indicator */}
        <div className="scroll-indicator"></div>
      </section>

      {/* 🌊 Wave Divider */}
      <div className="wave">
        <svg viewBox="0 0 1440 320">
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,160L80,165.3C160,171,320,181,480,176C640,171,800,149,960,138.7C1120,128,1280,128,1360,128L1440,128L1440,320L0,320Z"
          ></path>
        </svg>
      </div>

    </div>
  );
}

export default Landing;