import {
  Search,
  GeoAltFill,
  BriefcaseFill,
  LightningChargeFill
} from "react-bootstrap-icons";

function UserHero({ skill, city, setSkill, setCity, onSearch }) {
  return (
    <section
      style={{
        background: "linear-gradient(135deg,#1e3a8a,#2563eb)",
        padding: "80px 0",
        color: "white"
      }}
    >
      <div className="container">

        <h1
          style={{
            fontWeight: "800",
            fontSize: "42px",
            marginBottom: "15px"
          }}
        >
          Find Trusted Workers Near You
        </h1>

        <p
          style={{
            fontSize: "18px",
            opacity: 0.9,
            marginBottom: "40px"
          }}
        >
          Plumbers, electricians, cleaners — instantly
        </p>

        {/* SEARCH CARD */}
        <div
          style={{
            background: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(12px)",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 25px 60px rgba(0,0,0,0.25)"
          }}
        >
          {/* Skill */}
          <div style={{ position: "relative", marginBottom: "15px" }}>
            <BriefcaseFill
              style={{
                position: "absolute",
                left: "15px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#1e40af"
              }}
            />
            <input
              type="text"
              className="form-control"
              placeholder="Search by skill"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              style={{
                paddingLeft: "40px",
                height: "50px",
                borderRadius: "12px",
                border: "none"
              }}
            />
          </div>

          {/* City */}
          <div style={{ position: "relative", marginBottom: "15px" }}>
            <GeoAltFill
              style={{
                position: "absolute",
                left: "15px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#1e40af"
              }}
            />
            <input
              type="text"
              className="form-control"
              placeholder="Search by city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{
                paddingLeft: "40px",
                height: "50px",
                borderRadius: "12px",
                border: "none"
              }}
            />
          </div>

          {/* Search Button */}
          <button
            className="btn w-100"
            onClick={onSearch}
            style={{
              height: "50px",
              borderRadius: "12px",
              background: "linear-gradient(90deg,#6366f1,#4f46e5)",
              color: "white",
              fontWeight: "600",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px"
            }}
          >
            <Search />
            Search
          </button>
        </div>

        {/* Feature badges */}
        <div
          style={{
            marginTop: "40px",
            display: "flex",
            gap: "30px",
            flexWrap: "wrap",
            fontSize: "14px",
            opacity: 0.9
          }}
        >
          <span>
            <LightningChargeFill className="me-2" />
            Instant Hiring
          </span>
          <span>
            <BriefcaseFill className="me-2" />
            Verified Professionals
          </span>
          <span>
            <GeoAltFill className="me-2" />
            Local Services
          </span>
        </div>

      </div>
    </section>
  );
}

export default UserHero;
