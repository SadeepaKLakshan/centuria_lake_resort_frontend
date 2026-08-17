import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  Heart,
  MapPin,
  Search,
  Star,
  UsersRound,
} from "lucide-react";

import "./TourSection.css";

const tours = [
  {
    id: 1,
    name: "Udawalawe Safari",
    category: "Safari",
    location: "Udawalawe National Park",
    duration: "4 Hours",
    rating: 4.9,
    reviews: 120,
    people: "Up to 8",
    price: 8500,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.p7SA01W9Ac9J7F8A6d7eCAHaFj?r=0&pid=Api&h=220&P=0",
  },
  {
    id: 2,
    name: "Elephant Transit Home",
    category: "Wildlife",
    location: "Udawalawe",
    duration: "2 Hours",
    rating: 4.8,
    reviews: 95,
    people: "Up to 15",
    price: 4000,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.xq1Y7hVQAldCcYgw7jnK7wHaE7?r=0&pid=Api&h=220&P=0",
  },
  {
    id: 3,
    name: "Centuria Day Out",
    category: "Day Out",
    location: "Centuria Lake Resort",
    duration: "1 Day",
    rating: 4.7,
    reviews: 70,
    people: "Up to 20",
    price: 6500,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.8DIMeWkJCACmisyP-XY-XQHaE7?r=0&pid=Api&h=220&P=0",
  },
  {
    id: 4,
    name: "Romantic Night Package",
    category: "Romance",
    location: "Centuria Lake Resort",
    duration: "1 Night",
    rating: 5.0,
    reviews: 54,
    people: "2 Guests",
    price: 32000,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.TKQWwBtNFly1_vxeFL1fYAHaF3?r=0&pid=Api&h=220&P=0",
  },
];

const tourCategories = [
  "All",
  "Safari",
  "Wildlife",
  "Day Out",
  "Romance",
];

function TourSection() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);

  const filteredTours = tours.filter((tour) => {
    const matchesSearch = tour.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      tour.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleWishlist = (tourId) => {
    setWishlist((previousWishlist) => {
      if (previousWishlist.includes(tourId)) {
        return previousWishlist.filter((id) => id !== tourId);
      }

      return [...previousWishlist, tourId];
    });
  };

  return (
    <section className="tour-section" id="tours">
      <div className="tour-section-container">
        <div className="tour-section-header">
          <div>
            <span className="tour-small-title">
              Explore Udawalawe
            </span>

            <h2>
              Tour <strong>Packages</strong>
            </h2>

            <p>
              Experience unforgettable wildlife adventures,
              safari tours and luxury resort packages.
            </p>
          </div>

          <Link to="/tours" className="tour-see-all">
            See All Tours
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="tour-filter-bar">
          <div className="tour-search-box">
            <Search size={19} />

            <input
              type="search"
              value={searchText}
              onChange={(event) =>
                setSearchText(event.target.value)
              }
              placeholder="Search tour package..."
            />
          </div>

          <div className="tour-category-list">
            {tourCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  selectedCategory === category
                    ? "tour-category-button active"
                    : "tour-category-button"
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
                <div className="tour-grid">
          {filteredTours.map((tour) => (
            <article className="tour-card" key={tour.id}>
              <div className="tour-image-wrapper">
                <img
                  src={tour.image}
                  alt={tour.name}
                  loading="lazy"
                />

                <button
                  type="button"
                  className={
                    wishlist.includes(tour.id)
                      ? "tour-wishlist-button active"
                      : "tour-wishlist-button"
                  }
                  onClick={() => handleWishlist(tour.id)}
                  aria-label={`Add ${tour.name} to wishlist`}
                >
                  <Heart
                    size={18}
                    fill={
                      wishlist.includes(tour.id)
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>

                <span className="tour-rating-badge">
                  <Star size={14} fill="currentColor" />
                  {tour.rating}
                </span>
              </div>

              <div className="tour-card-content">
                <span className="tour-category">
                  {tour.category}
                </span>

                <h3>{tour.name}</h3>

                <div className="tour-location">
                  <MapPin size={15} />
                  <span>{tour.location}</span>
                </div>

                <div className="tour-details">
                  <span>
                    <Clock3 size={15} />
                    {tour.duration}
                  </span>

                  <span>
                    <UsersRound size={15} />
                    {tour.people}
                  </span>
                </div>

                <div className="tour-review-row">
                  <Star size={15} fill="currentColor" />
                  <span>
                    {tour.rating} ({tour.reviews} Reviews)
                  </span>
                </div>

                <div className="tour-price">
                  <strong>
                    LKR {tour.price.toLocaleString()}
                  </strong>

                  <span>/ Person</span>
                </div>

                <Link
                  to={`/tours/${tour.id}`}
                  className="tour-view-button"
                >
                  View Details
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredTours.length === 0 && (
          <div className="tour-empty-state">
            <h3>No tour packages found.</h3>

            <p>
              Try another search keyword or choose a
              different package category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default TourSection;