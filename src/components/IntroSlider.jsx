import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BedDouble,
  Binoculars,
  UtensilsCrossed,
} from "lucide-react";
import "./IntroSlider.css";

const slides = [
  {
    id: 1,
    title: "Taste Something Extraordinary",
    subtitle: "Restaurant & Food Delivery",
    description:
      "Discover Sri Lankan favourites, international meals and chef-created dining experiences.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=85",
    icon: UtensilsCrossed,
  },
  {
    id: 2,
    title: "Stay Beside Nature",
    subtitle: "Luxury Rooms & Suites",
    description:
      "Relax in beautifully designed rooms surrounded by the natural beauty of Udawalawe.",
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1800&q=85",
    icon: BedDouble,
  },
  {
    id: 3,
    title: "Explore the Wild",
    subtitle: "Safari Tours & Adventures",
    description:
      "Experience unforgettable wildlife, safari and nature adventures with our expert guides.",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=85",
    icon: Binoculars,
  },
];

function IntroSlider({ onComplete }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const slideTimer = window.setInterval(() => {
      setActiveIndex((currentIndex) => {
        if (currentIndex === slides.length - 1) {
          window.clearInterval(slideTimer);

          window.setTimeout(() => {
            onComplete();
          }, 1600);

          return currentIndex;
        }

        return currentIndex + 1;
      });
    }, 3200);

    return () => window.clearInterval(slideTimer);
  }, [onComplete]);

  const currentSlide = slides[activeIndex];
  const CurrentIcon = currentSlide.icon;

  return (
    <section className="intro-slider">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          className="intro-slide"
          style={{
            backgroundImage: `linear-gradient(
              90deg,
              rgba(31, 10, 4, 0.9) 0%,
              rgba(73, 19, 5, 0.68) 48%,
              rgba(43, 10, 0, 0.24) 100%
            ), url(${currentSlide.image})`,
          }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="intro-content"
            initial={{ opacity: 0, x: -55 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <div className="intro-icon">
              <CurrentIcon size={27} />
            </div>

            <span className="intro-subtitle">
              {currentSlide.subtitle}
            </span>

            <h1>{currentSlide.title}</h1>

            <p>{currentSlide.description}</p>

            <button
              type="button"
              className="intro-button"
              onClick={onComplete}
            >
              Enter Resort
              <ArrowRight size={19} />
            </button>
          </motion.div>

          <div className="intro-progress">
            {slides.map((slide, index) => (
              <button
                type="button"
                key={slide.id}
                aria-label={`Open slide ${index + 1}`}
                className={index === activeIndex ? "active" : ""}
                onClick={() => setActiveIndex(index)}
              >
                <span />
              </button>
            ))}
          </div>

          <button
            type="button"
            className="skip-intro"
            onClick={onComplete}
          >
            Skip Intro
          </button>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

export default IntroSlider;