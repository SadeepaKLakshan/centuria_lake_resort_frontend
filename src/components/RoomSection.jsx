import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BedDouble,
  Heart,
  Maximize2,
  Search,
  UsersRound,
} from "lucide-react";

import "./RoomSection.css";

const rooms = [
  {
    id: 1,
    name: "Lake View Deluxe Room",
    category: "Deluxe",
    description:
      "A comfortable deluxe room with beautiful lake views and modern facilities.",
    guests: 2,
    beds: 1,
    size: "28 m²",
    price: 18500,
    popular: false,
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    name: "Family Garden Suite",
    category: "Family",
    description:
      "A spacious family suite with garden access and enough room for everyone.",
    guests: 4,
    beds: 2,
    size: "45 m²",
    price: 27500,
    popular: false,
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    name: "Luxury Honeymoon Suite",
    category: "Honeymoon",
    description:
      "A romantic suite with elegant interiors, privacy and premium facilities.",
    guests: 2,
    beds: 1,
    size: "35 m²",
    price: 35000,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    name: "Executive Pool Villa",
    category: "Villa",
    description:
      "A private executive villa with luxury comfort and an exclusive pool.",
    guests: 2,
    beds: 1,
    size: "60 m²",
    price: 42000,
    popular: false,
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=85",
  },
];

const roomCategories = [
  "All",
  "Deluxe",
  "Family",
  "Honeymoon",
  "Villa",
];

function RoomSection() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);

  const filteredRooms = rooms.filter((room) => {
    const matchesSearch = room.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      room.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleWishlist = (roomId) => {
    setWishlist((previousWishlist) => {
      if (previousWishlist.includes(roomId)) {
        return previousWishlist.filter((id) => id !== roomId);
      }

      return [...previousWishlist, roomId];
    });
  };

  return (
    <section className="room-section" id="rooms">
      <div className="room-section-container">
        <div className="room-section-header">
          <div>
            <span className="room-small-title">
              Comfortable accommodation
            </span>

            <h2>
              Our <strong>Rooms</strong> & Suites
            </h2>

            <p>
              Stay in comfort with our carefully selected rooms and luxury
              suites.
            </p>
          </div>

          <Link to="/rooms" className="room-see-all">
            See All Rooms
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="room-filter-bar">
          <div className="room-search-box">
            <Search size={19} />

            <input
              type="search"
              value={searchText}
              onChange={(event) =>
                setSearchText(event.target.value)
              }
              placeholder="Search rooms..."
              aria-label="Search rooms"
            />
          </div>

          <div className="room-category-list">
            {roomCategories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  selectedCategory === category
                    ? "room-category-button active"
                    : "room-category-button"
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
                <div className="room-grid">
          {filteredRooms.map((room) => (
            <article className="room-card" key={room.id}>
              <div className="room-image-wrapper">
                <img
                  src={room.image}
                  alt={room.name}
                  loading="lazy"
                />

                {room.popular && (
                  <span className="room-popular-badge">
                    Popular
                  </span>
                )}

                <button
                  type="button"
                  className={
                    wishlist.includes(room.id)
                      ? "room-wishlist-button active"
                      : "room-wishlist-button"
                  }
                  onClick={() => handleWishlist(room.id)}
                  aria-label={`Add ${room.name} to wishlist`}
                >
                  <Heart
                    size={18}
                    fill={
                      wishlist.includes(room.id)
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>
              </div>

              <div className="room-card-content">
                <span className="room-category">
                  {room.category}
                </span>

                <h3>{room.name}</h3>

                <p className="room-description">
                  {room.description}
                </p>

                <div className="room-details">
                  <span>
                    <UsersRound size={15} />
                    {room.guests} Guests
                  </span>

                  <span>
                    <BedDouble size={15} />
                    {room.beds} Bed{room.beds > 1 ? "s" : ""}
                  </span>

                  <span>
                    <Maximize2 size={15} />
                    {room.size}
                  </span>
                </div>

                <div className="room-price">
                  <strong>
                    LKR {room.price.toLocaleString()}
                  </strong>

                  <span>/ Night</span>
                </div>

                <Link
                  to={`/rooms/${room.id}`}
                  className="room-book-button"
                >
                  Book Now
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="room-empty-state">
            <h3>No rooms found.</h3>

            <p>
              Try another search keyword or choose a different
              room category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default RoomSection;