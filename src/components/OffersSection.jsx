import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  Sparkles,
} from "lucide-react";

import "./OffersSection.css";

const offers = [
  {
    id: 1,
    title: "Weekend Family Package",
    subtitle: "20% OFF",
    description:
      "Enjoy a relaxing family stay with complimentary breakfast and pool access.",
    features: ["Free Breakfast", "Pool Access", "Family Room"],
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
    link: "/rooms",
    buttonText: "Book Package",
  },
  {
    id: 2,
    title: "Restaurant Special",
    subtitle: "Buy 2 Get 1 Free",
    description:
      "Enjoy selected dinner meals with a special limited-time dining offer.",
    features: ["Dinner Buffet", "Live Music", "Selected Meals"],
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85",
    link: "/foods",
    buttonText: "View Food Offer",
  },
  {
    id: 3,
    title: "Luxury Room Offer",
    subtitle: "3rd Night Free",
    description:
      "Stay for two nights in selected luxury rooms and receive the third night free.",
    features: ["Luxury Room", "Free Breakfast", "Late Checkout"],
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1400&q=85",
    link: "/rooms",
    buttonText: "View Rooms",
  },
  {
    id: 4,
    title: "Safari Adventure",
    subtitle: "10% OFF",
    description:
      "Explore Udawalawe National Park with a guided safari and comfortable jeep ride.",
    features: ["Jeep Ride", "Tour Guide", "Wildlife Safari"],
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=85",
    link: "/tours",
    buttonText: "Book Safari",
  },
];

function OffersSection() {
  const [currentOffer, setCurrentOffer] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextOffer = () => {
    setCurrentOffer((previous) =>
      previous === offers.length - 1 ? 0 : previous + 1
    );
  };

  const previousOffer = () => {
    setCurrentOffer((previous) =>
      previous === 0 ? offers.length - 1 : previous - 1
    );
  };

  useEffect(() => {
    if (paused) {
      return undefined;
    }

    const timer = window.setInterval(nextOffer, 5000);

    return () => window.clearInterval(timer);
  }, [paused]);

  const activeOffer = offers[currentOffer];

  return (
    <section
      className="offers-section"
      id="offers"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="offers-container">
        <div className="offers-heading">
          <div>
            <span className="offers-small-title">Limited time deals</span>

            <h2>
              Special <strong>Offers</strong>
            </h2>

            <p>
              Discover exclusive room, dining and safari offers prepared for
              Centuria guests.
            </p>
          </div>

          <Link to="/offers" className="offers-see-all">
            See All Offers
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="offers-slider">
          <article className="offer-card" key={activeOffer.id}>
            <div className="offer-image-wrapper">
              <img src={activeOffer.image} alt={activeOffer.title} />

              <div className="offer-image-overlay" />

              <div className="offer-badge">
                <Gift size={18} />
                Limited Time Offer
              </div>
            </div>

            <div className="offer-content">
              <div className="offer-icon">
                <Sparkles size={26} />
              </div>

              <span className="offer-subtitle">{activeOffer.subtitle}</span>

              <h3>{activeOffer.title}</h3>

              <p>{activeOffer.description}</p>

              <div className="offer-features">
                {activeOffer.features.map((feature) => (
                  <span key={feature}>{feature}</span>
                ))}
              </div>

              <Link to={activeOffer.link} className="offer-button">
                {activeOffer.buttonText}
                <ArrowRight size={18} />
              </Link>
            </div>
          </article>

          <button
            type="button"
            className="offer-arrow offer-arrow-left"
            onClick={previousOffer}
            aria-label="Previous offer"
          >
            <ChevronLeft size={25} />
          </button>

          <button
            type="button"
            className="offer-arrow offer-arrow-right"
            onClick={nextOffer}
            aria-label="Next offer"
          >
            <ChevronRight size={25} />
          </button>
        </div>

        <div className="offer-dots">
          {offers.map((offer, index) => (
            <button
              key={offer.id}
              type="button"
              className={
                index === currentOffer
                  ? "offer-dot offer-dot-active"
                  : "offer-dot"
              }
              onClick={() => setCurrentOffer(index)}
              aria-label={`Open offer ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default OffersSection;