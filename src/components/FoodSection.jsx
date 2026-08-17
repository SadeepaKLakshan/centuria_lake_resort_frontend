import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  Search,
  ShoppingCart,
  Star,
} from "lucide-react";

import "./FoodSection.css";

const foods = [
  {
    id: 1,
    name: "Chicken Biryani",
    category: "Rice",
    description:
      "Aromatic basmati rice cooked with tender chicken and traditional spices.",
    price: 1650,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=85",
    colorClass: "food-card-red",
  },
  {
    id: 2,
    name: "Seafood Noodles",
    category: "Noodles",
    description:
      "Stir-fried noodles prepared with fresh seafood and vegetables.",
    price: 1850,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=900&q=85",
    colorClass: "food-card-orange",
  },
  {
    id: 3,
    name: "Grilled Fish",
    category: "Seafood",
    description:
      "Fresh grilled fish served with lemon, herbs and seasonal vegetables.",
    price: 2250,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85",
    colorClass: "food-card-green",
  },
  {
    id: 4,
    name: "Beef Burger",
    category: "Fast Food",
    description:
      "Juicy beef burger served with cheese and crispy French fries.",
    price: 1450,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    colorClass: "food-card-deep-orange",
  },
  {
    id: 5,
    name: "Chocolate Lava Cake",
    category: "Desserts",
    description:
      "Warm chocolate cake served with smooth vanilla ice cream.",
    price: 950,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    colorClass: "food-card-purple",
  },
  {
    id: 6,
    name: "Fresh Fruit Platter",
    category: "Desserts",
    description:
      "A colourful selection of fresh seasonal tropical fruits.",
    price: 850,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=900&q=85",
    colorClass: "food-card-yellow",
  },
];

const categories = [
  "All",
  "Rice",
  "Noodles",
  "Seafood",
  "Fast Food",
  "Desserts",
];

function FoodSection() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      food.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (food) => {
    alert(`${food.name} will be added to the cart system later.`);
  };

  const handleWishlist = (foodId) => {
    setWishlist((previousWishlist) => {
      if (previousWishlist.includes(foodId)) {
        return previousWishlist.filter((id) => id !== foodId);
      }

      return [...previousWishlist, foodId];
    });
  };

  return (
    <section className="food-section" id="foods">
      <div className="food-section-container">
        <div className="food-section-header">
          <div>
            <span className="food-small-title">
              Chef selected meals
            </span>

            <h2>
              Our <strong>Delicious</strong> Food
            </h2>

            <p>
              A tasty world of flavours specially prepared for every guest.
            </p>
          </div>

          <Link to="/foods" className="food-see-all">
            See All Food
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="food-filter-bar">
          <div className="food-search-box">
            <Search size={19} />

            <input
              type="search"
              value={searchText}
              onChange={(event) =>
                setSearchText(event.target.value)
              }
              placeholder="Search food..."
              aria-label="Search food"
            />
          </div>

          <div className="food-category-list">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  selectedCategory === category
                    ? "food-category-button active"
                    : "food-category-button"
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
                <div className="food-grid">
          {filteredFoods.map((food) => (
            <article
              className={`food-card ${food.colorClass}`}
              key={food.id}
            >
              <div className="food-image-wrapper">
                <img
                  src={food.image}
                  alt={food.name}
                  loading="lazy"
                />

                <button
                  type="button"
                  className="food-wishlist-button"
                  onClick={() => handleWishlist(food.id)}
                  aria-label={`Add ${food.name} to wishlist`}
                >
                  <Heart
                    size={18}
                    fill={
                      wishlist.includes(food.id)
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>

                <span className="food-rating">
                  <Star size={14} fill="currentColor" />
                  {food.rating}
                </span>
              </div>

              <div className="food-card-content">
                <span className="food-category">
                  {food.category}
                </span>

                <h3>{food.name}</h3>

                <p>{food.description}</p>

                <div className="food-card-bottom">
                  <strong>
                    LKR {food.price.toLocaleString()}
                  </strong>

                  <button
                    type="button"
                    className="food-cart-button"
                    onClick={() =>
                      handleAddToCart(food)
                    }
                    aria-label={`Add ${food.name} to cart`}
                  >
                    <ShoppingCart size={18} />
                  </button>
                </div>

                <button
                  type="button"
                  className="food-add-button"
                  onClick={() =>
                    handleAddToCart(food)
                  }
                >
                  <span>Add to Cart</span>

                  <ArrowRight size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredFoods.length === 0 && (
          <div className="food-empty-state">
            <h3>No food items found.</h3>

            <p>
              Try another search keyword or select a
              different category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default FoodSection;