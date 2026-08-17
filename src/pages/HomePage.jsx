import React from "react";

// ==============================
// HOME PAGE COMPONENTS
// ==============================
import Header from "../components/Header";
import HeroSlider from "../components/HeroSlider";
import BookingBar from "../components/BookingBar";
import FeatureCards from "../components/FeatureCards";
import OffersSection from "../components/OffersSection";
import FoodSection from "../components/FoodSection";
import RoomSection from "../components/RoomSection";
import TourSection from "../components/TourSection";
import SpaSection from "../components/SpaSection";
import HomeDecorations from "../components/HomeDecorations";
import Footer from "../components/Footer";

// ==============================
// HOME PAGE CSS
// ==============================
import "./HomePage.css";

function HomePage() {
  return (
    <div className="home-page">

      {/* ==================================
          HEADER
      ================================== */}
      <Header />

      {/* ==================================
          HERO / MAIN SLIDER
      ================================== */}
      <main>

        <section className="home-hero-area">
          <HeroSlider />

          {/* Hotel availability search */}
          <BookingBar />
        </section>

        {/* ==================================
            DECORATIVE HOME ELEMENTS
        ================================== */}
        <HomeDecorations />

        {/* ==================================
            MAIN HOTEL SERVICES
        ================================== */}
        <FeatureCards />

        {/* ==================================
            SPECIAL OFFERS
        ================================== */}
        <OffersSection />

        {/* ==================================
            POPULAR FOODS
        ================================== */}
        <FoodSection />

        {/* ==================================
            POPULAR ROOMS
        ================================== */}
        <RoomSection />

        {/* ==================================
            TOURS & ACTIVITIES
        ================================== */}
        <TourSection />

        {/* ==================================
            SPA & WELLNESS
            NEW SECTION
        ================================== */}
        <SpaSection />

      </main>

      {/* ==================================
          FOOTER
      ================================== */}
      <Footer />

    </div>
  );
}

export default HomePage;