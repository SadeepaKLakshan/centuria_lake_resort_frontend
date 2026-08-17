import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useParams,
  Link,
} from "react-router-dom";

// ============================================
// MAIN PAGES
// ============================================

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

// ============================================
// CUSTOMER DASHBOARD
// ============================================

import CustomerDashboard from "./pages/CustomerDashboard";

// ============================================
// GLOBAL CSS
// ============================================

import "./App.css";


// =====================================================
// TEMPORARY PAGE
// Used until the full pages are developed.
// =====================================================

function TemporaryPage({ title }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
        background:
          "linear-gradient(135deg, #fff8f3 0%, #ffffff 45%, #fff2e5 100%)",
      }}
    >
      <div
        style={{
          width: "min(600px, 100%)",
          padding: "50px 35px",
          borderRadius: "25px",
          textAlign: "center",
          background: "#ffffff",
          border: "2px solid #ffb32c",
          boxShadow: "0 20px 60px rgba(80, 30, 5, 0.15)",
        }}
      >

        {/* Small icon */}

        <div
          style={{
            width: "75px",
            height: "75px",
            margin: "0 auto 20px",
            display: "grid",
            placeItems: "center",
            borderRadius: "50%",
            color: "#ffffff",
            fontSize: "32px",
            background:
              "linear-gradient(135deg, #e71922, #ff5b17, #ff9800)",
          }}
        >
          ✦
        </div>

        {/* Hotel Name */}

        <p
          style={{
            margin: "0 0 8px",
            color: "#ef4a18",
            fontSize: "12px",
            fontWeight: "900",
            letterSpacing: "2px",
            textTransform: "uppercase",
          }}
        >
          Centuria Lake Resort Udawalawe
        </p>

        {/* Page title */}

        <h1
          style={{
            margin: "0",
            color: "#30170d",
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "clamp(32px, 5vw, 48px)",
          }}
        >
          {title}
        </h1>

        <p
          style={{
            maxWidth: "450px",
            margin: "15px auto 0",
            color: "#80685d",
            lineHeight: "1.7",
          }}
        >
          This page is ready for the next development stage of the
          Centuria Lake Resort management system.
        </p>

        {/* Back Home */}

        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            marginTop: "28px",
            padding: "13px 24px",
            borderRadius: "999px",
            color: "#ffffff",
            fontWeight: "800",
            textDecoration: "none",
            background:
              "linear-gradient(90deg, #e71922, #ff5b17, #ff9800)",
            boxShadow: "0 10px 25px rgba(255, 87, 34, 0.25)",
          }}
        >
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}


// =====================================================
// SPA DETAILS TEMPORARY PAGE
// =====================================================

function SpaDetailsPage() {

  const { id } = useParams();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
        background:
          "linear-gradient(135deg, #fff7f1, #ffffff, #fff0df)",
      }}
    >
      <div
        style={{
          width: "min(650px, 100%)",
          padding: "50px",
          borderRadius: "25px",
          textAlign: "center",
          background: "#ffffff",
          border: "2px solid #ffae24",
          boxShadow: "0 20px 60px rgba(70, 25, 5, 0.15)",
        }}
      >

        <div
          style={{
            width: "80px",
            height: "80px",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 20px",
            borderRadius: "50%",
            color: "#ffffff",
            fontSize: "35px",
            background:
              "linear-gradient(135deg, #d71920, #ff5b17, #ff9800)",
          }}
        >
          ✨
        </div>

        <p
          style={{
            margin: "0 0 7px",
            color: "#e94518",
            fontSize: "12px",
            fontWeight: "900",
            letterSpacing: "2px",
          }}
        >
          CENTURIA SPA & WELLNESS
        </p>

        <h1
          style={{
            margin: 0,
            color: "#30170d",
            fontFamily: "Georgia, 'Times New Roman', serif",
          }}
        >
          Spa Treatment
        </h1>

        <p
          style={{
            marginTop: "12px",
            color: "#80685d",
          }}
        >
          Treatment ID: {id}
        </p>

        <p
          style={{
            maxWidth: "480px",
            margin: "15px auto",
            color: "#80685d",
            lineHeight: "1.7",
          }}
        >
          The complete treatment details, date selection, time
          selection and spa reservation system will be added here.
        </p>

        <Link
          to="/"
          style={{
            display: "inline-block",
            marginTop: "20px",
            padding: "13px 25px",
            borderRadius: "30px",
            color: "#ffffff",
            fontWeight: "800",
            textDecoration: "none",
            background:
              "linear-gradient(90deg, #e71922, #ff5b17, #ff9800)",
          }}
        >
          ← Return Home
        </Link>

      </div>
    </div>
  );
}


// =====================================================
// MAIN APP
// =====================================================

function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* =========================================
            HOME
        ========================================= */}

        <Route
          path="/"
          element={<HomePage />}
        />


        {/* =========================================
            LOGIN
        ========================================= */}

        <Route
          path="/login"
          element={<LoginPage />}
        />


        {/* =========================================
            REGISTER
        ========================================= */}

        <Route
          path="/register"
          element={<RegisterPage />}
        />


        {/* =========================================
            CUSTOMER DASHBOARD
        ========================================= */}

        <Route
          path="/dashboard/customer"
          element={<CustomerDashboard />}
        />


        {/* =========================================
            SPA & WELLNESS
        ========================================= */}

        <Route
          path="/spa"
          element={
            <TemporaryPage
              title="Spa & Wellness"
            />
          }
        />


        {/* Spa individual treatment */}

        <Route
          path="/spa/:id"
          element={<SpaDetailsPage />}
        />


        {/* =========================================
            ROOMS
        ========================================= */}

        <Route
          path="/rooms"
          element={
            <TemporaryPage
              title="Rooms & Suites"
            />
          }
        />


        {/* =========================================
            FOOD & DINING
        ========================================= */}

        <Route
          path="/food"
          element={
            <TemporaryPage
              title="Food & Dining"
            />
          }
        />


        {/* =========================================
            TOURS
        ========================================= */}

        <Route
          path="/tours"
          element={
            <TemporaryPage
              title="Tours & Activities"
            />
          }
        />


        {/* =========================================
            ABOUT
        ========================================= */}

        <Route
          path="/about"
          element={
            <TemporaryPage
              title="About Centuria"
            />
          }
        />


        {/* =========================================
            CONTACT
        ========================================= */}

        <Route
          path="/contact"
          element={
            <TemporaryPage
              title="Contact Us"
            />
          }
        />


        {/* =========================================
            NOT FOUND
        ========================================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;