import { useNavigate } from "react-router-dom";
import { HouseFill, ArrowLeftCircleFill } from "react-bootstrap-icons";

function PageNotFound() {
  const navigate = useNavigate();

  return (
    <div className="pnf-wrapper">

      {/* Floating Shapes */}
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>
      <div className="shape shape3"></div>
      <div className="shape shape4"></div>

      <div className="pnf-content">

        {/* Glitch 404 */}
        <h1 className="glitch" data-text="404">
          404
        </h1>

        {/* Broken Robot Illustration */}
        <div className="robot">
          <div className="robot-head">
            <div className="robot-eye left"></div>
            <div className="robot-eye right broken"></div>
          </div>
          <div className="robot-body"></div>
        </div>

        <h3 className="fw-bold mt-4">Something went wrong</h3>
        <p className="pnf-sub">
          The page you’re looking for doesn’t exist or moved somewhere else.
        </p>

        <div className="d-flex gap-3 mt-4 justify-content-center flex-wrap">
          <button
            className="btn btn-light fw-semibold px-4"
            onClick={() => navigate("/")}
          >
            <HouseFill className="me-2" />
            Go Home
          </button>

          <button
            className="btn btn-outline-light fw-semibold px-4"
            onClick={() => navigate(-1)}
          >
            <ArrowLeftCircleFill className="me-2" />
            Go Back
          </button>
        </div>

      </div>

      <style>{`

        .pnf-wrapper {
          min-height: 100vh;
          background: linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          color: white;
          text-align: center;
        }

        .pnf-content {
          position: relative;
          z-index: 2;
          max-width: 600px;
          padding: 20px;
        }

        /* GLITCH EFFECT */
        .glitch {
          font-size: 120px;
          font-weight: 900;
          position: relative;
          letter-spacing: 6px;
          animation: glitch 1s infinite;
        }

        .glitch:before,
        .glitch:after {
          content: attr(data-text);
          position: absolute;
          left: 0;
        }

        .glitch:before {
          animation: glitchTop 1s infinite;
          color: #f43f5e;
          clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
        }

        .glitch:after {
          animation: glitchBottom 1s infinite;
          color: #22d3ee;
          clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
        }

        @keyframes glitch {
          0% { transform: none; }
          20% { transform: skew(-2deg); }
          40% { transform: skew(2deg); }
          60% { transform: none; }
        }

        @keyframes glitchTop {
          0% { transform: translate(0); }
          50% { transform: translate(-5px,-5px); }
          100% { transform: translate(0); }
        }

        @keyframes glitchBottom {
          0% { transform: translate(0); }
          50% { transform: translate(5px,5px); }
          100% { transform: translate(0); }
        }

        /* ROBOT */
        .robot {
          margin: 20px auto;
          width: 100px;
        }

        .robot-head {
          width: 100px;
          height: 70px;
          background: white;
          border-radius: 10px;
          position: relative;
        }

        .robot-eye {
          width: 15px;
          height: 15px;
          background: #1e3a8a;
          border-radius: 50%;
          position: absolute;
          top: 25px;
        }

        .robot-eye.left { left: 25px; }
        .robot-eye.right { right: 25px; }

        .robot-eye.broken {
          background: red;
          animation: blink 0.6s infinite;
        }

        .robot-body {
          width: 70px;
          height: 60px;
          background: white;
          margin: 10px auto 0;
          border-radius: 8px;
        }

        @keyframes blink {
          0% { opacity: 1; }
          50% { opacity: 0.2; }
          100% { opacity: 1; }
        }

        /* FLOATING SHAPES */
        .shape {
          position: absolute;
          border-radius: 50%;
          opacity: 0.15;
          animation: float 8s infinite ease-in-out;
        }

        .shape1 {
          width: 200px;
          height: 200px;
          background: #6366f1;
          top: 10%;
          left: 10%;
        }

        .shape2 {
          width: 150px;
          height: 150px;
          background: #f43f5e;
          bottom: 15%;
          right: 15%;
          animation-delay: 2s;
        }

        .shape3 {
          width: 120px;
          height: 120px;
          background: #22d3ee;
          top: 60%;
          left: 5%;
          animation-delay: 4s;
        }

        .shape4 {
          width: 180px;
          height: 180px;
          background: #facc15;
          top: 20%;
          right: 5%;
          animation-delay: 6s;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }

        .pnf-sub {
          opacity: 0.8;
        }

      `}</style>
    </div>
  );
}

export default PageNotFound;
