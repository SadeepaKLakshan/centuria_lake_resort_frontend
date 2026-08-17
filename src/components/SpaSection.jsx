import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  Heart,
  Search,
  Sparkles,
  Star,
  Users,
} from "lucide-react";

import "./SpaSection.css";

const spaServices = [
  {
    id: 1,
    category: "Women",
    name: "Luxury Herbal Spa",
    description:
      "A relaxing herbal wellness treatment with aromatic oils and calming natural ingredients.",
    duration: "60 Min",
    guests: "1 Guest",
    rating: 4.9,
    reviews: 86,
    price: "LKR 7,500",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=90",
    badge: "Popular",
  },

  {
    id: 2,
    category: "Men",
    name: "Gentleman's Wellness",
    description:
      "A refreshing wellness experience designed for relaxation after travel and outdoor activities.",
    duration: "60 Min",
    guests: "1 Guest",
    rating: 4.8,
    reviews: 62,
    price: "LKR 7,000",
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1000&q=90",
  },

  {
    id: 3,
    category: "Couples",
    name: "Couple Relaxation Retreat",
    description:
      "A peaceful private wellness session created for couples enjoying their Centuria getaway.",
    duration: "90 Min",
    guests: "2 Guests",
    rating: 5.0,
    reviews: 104,
    price: "LKR 15,500",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=90",
    badge: "Best Choice",
  },

  {
    id: 4,
    category: "Family",
    name: "Family Wellness Experience",
    description:
      "A gentle family-friendly relaxation experience with calm surroundings and wellness activities.",
    duration: "75 Min",
    guests: "Family",
    rating: 4.7,
    reviews: 48,
    price: "LKR 12,500",
    image:
      "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1000&q=90",
  },

  {
    id: 5,
    category: "Women",
    name: "Aromatic Beauty Ritual",
    description:
      "A premium relaxation and beauty ritual with calming aromas and a peaceful resort atmosphere.",
    duration: "75 Min",
    guests: "1 Guest",
    rating: 4.8,
    reviews: 71,
    price: "LKR 8,900",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=90",
  },

  {
    id: 6,
    category: "Men",
    name: "Deep Relaxation Therapy",
    description:
      "A calming wellness session ideal after safari tours, travelling or a long active day.",
    duration: "75 Min",
    guests: "1 Guest",
    rating: 4.9,
    reviews: 57,
    price: "LKR 8,200",
    image:
      "https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=1000&q=90",
  },

  {
    id: 7,
    category: "Couples",
    name: "Romantic Spa Escape",
    description:
      "A luxury spa escape featuring a relaxing private setting for romantic resort stays.",
    duration: "120 Min",
    guests: "2 Guests",
    rating: 4.9,
    reviews: 93,
    price: "LKR 19,500",
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1000&q=90",
  },

  {
    id: 8,
    category: "Family",
    name: "Young Guest Wellness",
    description:
      "A safe, gentle and family-supervised wellness experience focused on relaxation and comfort.",
    duration: "45 Min",
    guests: "Family",
    rating: 4.6,
    reviews: 35,
    price: "LKR 6,500",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=90",
  },
];

const categories = [
  "All",
  "Women",
  "Men",
  "Couples",
  "Family",
];

function SpaSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [wishlist, setWishlist] = useState([]);

  const filteredServices = useMemo(() => {
    return spaServices.filter((service) => {
      const matchesCategory =
        selectedCategory === "All" ||
        service.category === selectedCategory;

      const keyword = searchTerm
        .trim()
        .toLowerCase();

      const matchesSearch =
        !keyword ||
        service.name
          .toLowerCase()
          .includes(keyword) ||
        service.description
          .toLowerCase()
          .includes(keyword) ||
        service.category
          .toLowerCase()
          .includes(keyword);

      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  const visibleServices =
    filteredServices.slice(0, 4);

  const toggleWishlist = (id) => {
    setWishlist((previous) => {
      if (previous.includes(id)) {
        return previous.filter(
          (itemId) => itemId !== id
        );
      }

      return [...previous, id];
    });
  };

  return (
    <section
      className="spa-section"
      id="spa-wellness"
    >
      <div className="spa-section-container">
        <header className="spa-section-header">
          <div>
            <span className="spa-small-title">
              Relax • Refresh • Renew
            </span>

            <h2>
              Luxury <strong>Spa &amp; Wellness</strong>
            </h2>

            <p>
              Restore your body and mind with
              relaxing wellness experiences created
              for women, men, couples and families.
            </p>
          </div>

          <Link
            to="/spa"
            className="spa-see-all"
          >
            See All Spa
            <ArrowRight size={18} />
          </Link>
        </header>

        {/* Search + filters */}

        <div className="spa-search-area">
          <div className="spa-search-box">
            <Search size={21} />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              placeholder="Search spa treatments, wellness packages..."
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() =>
                  setSearchTerm("")
                }
              >
                Clear
              </button>
            )}
          </div>

          <div className="spa-category-buttons">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  selectedCategory === category
                    ? "spa-category-button active"
                    : "spa-category-button"
                }
                onClick={() =>
                  setSelectedCategory(category)
                }
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}

        {visibleServices.length > 0 ? (
          <div className="spa-grid">
            {visibleServices.map((service) => (
              <article
                className="spa-card"
                key={service.id}
              >
                <div className="spa-image-wrapper">
                  <img
                    src={service.image}
                    alt={service.name}
                  />

                  {service.badge && (
                    <span className="spa-popular-badge">
                      {service.badge}
                    </span>
                  )}

                  <button
                    type="button"
                    className={
                      wishlist.includes(
                        service.id
                      )
                        ? "spa-wishlist-button active"
                        : "spa-wishlist-button"
                    }
                    onClick={() =>
                      toggleWishlist(service.id)
                    }
                    aria-label="Add spa treatment to wishlist"
                  >
                    <Heart
                      size={19}
                      fill={
                        wishlist.includes(
                          service.id
                        )
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                  <div className="spa-category-label">
                    <Sparkles size={14} />
                    {service.category}
                  </div>
                </div>

                <div className="spa-card-content">
                  <div className="spa-rating-row">
                    <span>
                      <Star
                        size={15}
                        fill="currentColor"
                      />
                      {service.rating}
                    </span>

                    <small>
                      ({service.reviews} Reviews)
                    </small>
                  </div>

                  <h3>{service.name}</h3>

                  <p>
                    {service.description}
                  </p>

                  <div className="spa-details">
                    <span>
                      <Clock3 size={16} />
                      {service.duration}
                    </span>

                    <span>
                      <Users size={16} />
                      {service.guests}
                    </span>
                  </div>

                  <div className="spa-card-footer">
                    <div className="spa-price">
                      <small>Starting from</small>

                      <strong>
                        {service.price}
                      </strong>
                    </div>

                    <Link
                      to={`/spa/${service.id}`}
                      className="spa-book-button"
                    >
                      Book Now
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="spa-empty-state">
            <Search size={35} />

            <h3>
              No spa treatments found
            </h3>

            <p>
              Try another search or select a
              different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
            >
              View All Spa Services
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default SpaSection;