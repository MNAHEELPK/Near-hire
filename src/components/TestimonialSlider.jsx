import { useEffect, useState } from "react";
import { StarFill } from "react-bootstrap-icons";

function TestimonialSlider() {
  const testimonials = [
    {
      name: "Priya S.",
      text: "NearHire helped me fix my plumbing issue within an hour. Amazing experience!",
      rating: 5
    },
    {
      name: "Rahul M.",
      text: "Very professional electrician. On time and affordable pricing.",
      rating: 4
    },
    {
      name: "Anjali K.",
      text: "Booking was smooth and the worker was highly skilled. Highly recommended!",
      rating: 5
    }
  ];

  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % testimonials.length);
        setFade(true);
      }, 300);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const current = testimonials[index];

  return (
    <section className="mb-5">
      <h4 className="fw-bold mb-4">💬 What Customers Say</h4>

      <div
        style={{
          background: "linear-gradient(135deg,#6366f1,#4f46e5)",
          borderRadius: "20px",
          padding: "50px",
          color: "white",
          textAlign: "center",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            opacity: fade ? 1 : 0,
            transition: "opacity 0.5s ease"
          }}
        >
          <div className="mb-3">
            {[...Array(current.rating)].map((_, i) => (
              <StarFill key={i} className="me-1 text-warning" />
            ))}
          </div>

          <p className="fs-5" style={{ maxWidth: "700px", margin: "auto" }}>
            "{current.text}"
          </p>

          <div className="mt-3 fw-semibold">
            — {current.name}
          </div>
        </div>

        {/* Indicators */}
        <div
          style={{
            marginTop: "25px",
            display: "flex",
            justifyContent: "center",
            gap: "10px"
          }}
        >
          {testimonials.map((_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: i === index ? "white" : "rgba(255,255,255,0.4)",
                cursor: "pointer",
                transition: "0.3s"
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialSlider;
