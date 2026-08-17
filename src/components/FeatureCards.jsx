import { Link } from "react-router-dom";
import {
  ArrowRight,
  BedDouble,
  CalendarCheck,
  Camera,
  UtensilsCrossed,
} from "lucide-react";

import "./FeatureCards.css";

const features = [
  {
    id: 1,
    title: "Luxury Rooms",
    description: "Comfortable and spacious rooms with premium facilities.",
    linkText: "View Rooms",
    link: "/rooms",
    icon: BedDouble,
    colorClass: "feature-red",
  },
  {
    id: 2,
    title: "Food & Dining",
    description: "Delicious foods prepared for every mood and occasion.",
    linkText: "View Menu",
    link: "/foods",
    icon: UtensilsCrossed,
    colorClass: "feature-orange",
  },
  {
    id: 3,
    title: "Tours & Activities",
    description: "Explore top destinations, safari tours and activities.",
    linkText: "View Tours",
    link: "/tours",
    icon: Camera,
    colorClass: "feature-red",
  },
  {
    id: 4,
    title: "Easy Booking",
    description: "Book your hotel stay quickly and without difficulty.",
    linkText: "Book Now",
    link: "/rooms",
    icon: CalendarCheck,
    colorClass: "feature-orange",
  },
];

function FeatureCards() {
  return (
    <section className="feature-section" id="services">
      <div className="feature-container">
        {features.map((feature) => {
          const FeatureIcon = feature.icon;

          return (
            <article className="feature-card" key={feature.id}>
              <div
                className={`feature-icon-wrapper ${feature.colorClass}`}
              >
                <FeatureIcon size={31} strokeWidth={2.2} />
              </div>

              <div className="feature-card-content">
                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <Link to={feature.link} className="feature-link">
                  <span>{feature.linkText}</span>
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default FeatureCards;