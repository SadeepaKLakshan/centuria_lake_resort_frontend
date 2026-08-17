import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import "./HeroSlider.css";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600",
    title: "Welcome to",
    hotel: "Centuria Lake Resort Udawalawe",
    description:
      "Experience Nature, Luxury & Tranquility in the heart of Udawalawe.",
    button: "Explore More",
  },
  {
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1600",
    title: "Luxury Rooms",
    hotel: "Book Your Perfect Stay",
    description:
      "Elegant rooms with modern facilities and breathtaking views.",
    button: "Book Now",
  },
  {
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600",
    title: "Fine Dining",
    hotel: "Enjoy Delicious Food",
    description:
      "Taste authentic Sri Lankan and international cuisine.",
    button: "View Menu",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    <section className="hero-slider">

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="slide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            backgroundImage: `url(${slides[current].image})`,
          }}
        >
          <div className="overlay">

            <div className="hero-content">

              <h4>{slides[current].title}</h4>

              <h1>{slides[current].hotel}</h1>

              <p>{slides[current].description}</p>

              <button className="hero-btn">
                {slides[current].button}
                <ArrowRight size={18} />
              </button>

            </div>

          </div>
        </motion.div>
      </AnimatePresence>

      {/* LEFT ARROW */}

      <button
        className="slider-arrow left-arrow"
        onClick={previousSlide}
      >
        <ChevronLeft size={28} />
      </button>

      {/* RIGHT ARROW */}

      <button
        className="slider-arrow right-arrow"
        onClick={nextSlide}
      >
        <ChevronRight size={28} />
      </button>

      {/* DOTS */}

      <div className="dots">

        {slides.map((_, index) => (
          <span
            key={index}
            className={
              current === index
                ? "dot active"
                : "dot"
            }
            onClick={() => setCurrent(index)}
          />
        ))}

      </div>

    </section>
  );
}