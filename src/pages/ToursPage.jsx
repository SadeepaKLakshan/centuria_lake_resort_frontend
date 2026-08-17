import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MapPinned } from "lucide-react";

function ToursPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fffaf7",
        padding: "30px",
      }}
    >
      <button
        onClick={() => navigate("/")}
        style={{
          border: "none",
          background: "linear-gradient(90deg,#ef3428,#ff9800)",
          color: "#fff",
          padding: "12px 22px",
          borderRadius: "30px",
          fontWeight: "700",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <ArrowLeft size={18} />
        Back Home
      </button>

      <div
        style={{
          maxWidth: "1200px",
          margin: "70px auto",
          textAlign: "center",
        }}
      >
        <MapPinned
          size={70}
          color="#ff5b18"
        />

        <h1
          style={{
            fontSize: "52px",
            margin: "20px 0 10px",
          }}
        >
          Tours & Activities
        </h1>

        <p style={{ color: "#76645c" }}>
          Explore Udawalawe safari adventures, nature tours
          and unforgettable experiences.
        </p>
      </div>
    </div>
  );
}

export default ToursPage;
