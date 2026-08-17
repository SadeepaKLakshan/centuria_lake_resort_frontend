import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, BedDouble } from "lucide-react";

function RoomsPage() {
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
          color: "white",
          padding: "12px 22px",
          borderRadius: "30px",
          cursor: "pointer",
          fontWeight: "700",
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
        <BedDouble
          size={70}
          color="#ff5b18"
        />

        <h1
          style={{
            fontSize: "52px",
            margin: "20px 0 10px",
            color: "#291913",
          }}
        >
          Luxury Rooms
        </h1>

        <p
          style={{
            fontSize: "17px",
            color: "#76645c",
          }}
        >
          Discover comfortable rooms and luxury stays at
          Centuria Lake Resort Udawalawe.
        </p>
      </div>
    </div>
  );
}

export default RoomsPage;