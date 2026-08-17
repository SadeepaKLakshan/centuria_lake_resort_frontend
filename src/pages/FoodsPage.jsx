import {
  useMemo,
  useRef,
  useState,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  ShoppingCart,
  Star,
  UtensilsCrossed,
  X,
} from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import "./FoodsPage.css";

/* =========================================================
   CATEGORY DATA
   ========================================================= */

const foodCategories = [
  {
    id: "rice",
    name: "Rice",
    emoji: "🍚",
    items: [
      "Chicken Fried Rice",
      "Egg Fried Rice",
      "Vegetable Fried Rice",
      "Seafood Fried Rice",
      "Mixed Fried Rice",
      "Prawns Fried Rice",
      "Beef Fried Rice",
      "Pork Fried Rice",
      "Cuttlefish Fried Rice",
      "Chicken Biryani",
      "Seafood Biryani",
      "Special Basmati Rice",
    ],
  },

  {
    id: "kottu",
    name: "Kottu",
    emoji: "🍜",
    items: [
      "Chicken Kottu",
      "Cheese Kottu",
      "Egg Kottu",
      "Vegetable Kottu",
      "Seafood Kottu",
      "Mixed Kottu",
      "Beef Kottu",
      "Pork Kottu",
      "Dolphin Kottu",
      "Cheese Chicken Kottu",
      "Cuttlefish Kottu",
      "Special Hotel Kottu",
    ],
  },

  {
    id: "rice-curry",
    name: "Rice & Curry",
    emoji: "🍛",
    items: [
      "Chicken Rice & Curry",
      "Fish Rice & Curry",
      "Egg Rice & Curry",
      "Pork Rice & Curry",
      "Beef Rice & Curry",
      "Prawns Rice & Curry",
      "Cuttlefish Rice & Curry",
      "Vegetable Rice & Curry",
      "Crab Rice & Curry",
      "Special Sri Lankan Rice & Curry",
    ],
  },

  {
    id: "chicken",
    name: "Chicken",
    emoji: "🍗",
    items: [
      "Devilled Chicken",
      "Fried Chicken",
      "Grilled Chicken",
      "Chicken Curry",
      "BBQ Chicken",
      "Garlic Chicken",
      "Hot Butter Chicken",
      "Chicken Steak",
      "Chicken Stir-Fry",
      "Black Pepper Chicken",
      "Sweet & Sour Chicken",
      "Crispy Chicken",
    ],
  },

  {
    id: "fish",
    name: "Fish",
    emoji: "🐟",
    items: [
      "Devilled Fish",
      "Fried Fish",
      "Grilled Fish",
      "Fish Curry",
      "Fish Stew",
      "Garlic Butter Fish",
      "Hot Butter Fish",
      "Sweet & Sour Fish",
      "Fish Steak",
      "Black Pepper Fish",
    ],
  },

  {
    id: "egg",
    name: "Egg",
    emoji: "🥚",
    items: [
      "Cheese Omelette",
      "Vegetable Omelette",
      "Sri Lankan Omelette",
      "Chicken Omelette",
      "Plain Omelette",
      "Boiled Eggs",
      "Fried Eggs",
      "Scrambled Eggs",
    ],
  },

  {
    id: "cuttlefish",
    name: "Cuttlefish",
    emoji: "🦑",
    items: [
      "Devilled Cuttlefish",
      "Fried Cuttlefish",
      "Grilled Cuttlefish",
      "Cuttlefish Curry",
      "Hot Butter Cuttlefish",
      "Garlic Cuttlefish",
      "Black Pepper Cuttlefish",
      "Sweet & Sour Cuttlefish",
    ],
  },

  {
    id: "pork",
    name: "Pork",
    emoji: "🐖",
    items: [
      "Devilled Pork",
      "Pork Curry",
      "Grilled Pork",
      "BBQ Pork",
      "Fried Pork",
      "Black Pork Curry",
      "Garlic Pork",
      "Pepper Pork",
      "Pork Stir-Fry",
      "Sweet & Sour Pork",
    ],
  },

  {
    id: "beef",
    name: "Beef",
    emoji: "🥩",
    items: [
      "Devilled Beef",
      "Beef Curry",
      "Grilled Beef",
      "Beef Steak",
      "Black Pepper Beef",
      "Beef Stir-Fry",
      "Garlic Beef",
      "BBQ Beef",
      "Beef Chilli",
      "Beef with Vegetables",
    ],
  },

  {
    id: "desserts",
    name: "Desserts",
    emoji: "🍰",
    items: [
      "Watalappam",
      "Caramel Pudding",
      "Chocolate Cake",
      "Vanilla Cake",
      "Fruit Salad",
      "Ice Cream Sundae",
      "Curd & Treacle",
      "Chocolate Brownie",
      "Fruit Custard",
      "Cheesecake",
      "Chocolate Mousse",
      "Banana Split",
    ],
  },

  {
    id: "prawns",
    name: "Prawns",
    emoji: "🍤",
    items: [
      "Devilled Prawns",
      "Fried Prawns",
      "Prawns Curry",
      "Grilled Prawns",
      "Garlic Butter Prawns",
      "Hot Butter Prawns",
      "Black Pepper Prawns",
      "Sweet & Sour Prawns",
      "BBQ Prawns",
      "Prawns Stir-Fry",
    ],
  },

  {
    id: "mojitos",
    name: "Mojitos",
    emoji: "🍹",
    items: [
      "Classic Lime Mojito",
      "Mint Mojito",
      "Strawberry Mojito",
      "Passion Fruit Mojito",
      "Watermelon Mojito",
      "Blueberry Mojito",
      "Mango Mojito",
      "Pineapple Mojito",
      "Green Apple Mojito",
      "Orange Mojito",
    ],
  },

  {
    id: "drinks",
    name: "Drinks",
    emoji: "🥤",
    items: [
      "Fresh Orange Juice",
      "Mango Juice",
      "Pineapple Juice",
      "Watermelon Juice",
      "Papaya Juice",
      "Lime Juice",
      "Avocado Juice",
      "Mixed Fruit Juice",
      "Iced Coffee",
      "Hot Coffee",
      "Ceylon Tea",
      "Milk Tea",
      "Iced Tea",
      "Chocolate Milkshake",
      "Vanilla Milkshake",
      "Strawberry Milkshake",
      "Soft Drinks",
      "Mineral Water",
    ],
  },

  {
    id: "noodles",
    name: "Noodles",
    emoji: "🍝",
    items: [
      "Chicken Noodles",
      "Egg Noodles",
      "Vegetable Noodles",
      "Seafood Noodles",
      "Mixed Noodles",
      "Beef Noodles",
      "Pork Noodles",
      "Prawns Noodles",
      "Cuttlefish Noodles",
      "Spicy Sri Lankan Noodles",
    ],
  },

  {
    id: "hoppers",
    name: "Hoppers",
    emoji: "🥞",
    items: [
      "Plain Hopper",
      "Egg Hopper",
      "Milk Hopper",
      "Cheese Hopper",
      "Cheese Egg Hopper",
      "Chicken Hopper",
      "Vegetable Hopper",
      "Honey Hopper",
    ],
  },

  {
    id: "sandwiches",
    name: "Sandwiches",
    emoji: "🥪",
    items: [
      "Chicken Sandwich",
      "Egg Sandwich",
      "Tuna Sandwich",
      "Cheese Sandwich",
      "Vegetable Sandwich",
      "Club Sandwich",
      "Grilled Chicken Sandwich",
      "Chicken & Cheese Sandwich",
      "Egg & Cheese Sandwich",
      "Seafood Sandwich",
      "Spicy Chicken Sandwich",
      "Double Cheese Sandwich",
    ],
  },

  {
    id: "submarines",
    name: "Submarines",
    emoji: "🌭",
    items: [
      "Chicken Submarine",
      "Crispy Chicken Submarine",
      "Beef Submarine",
      "Tuna Submarine",
      "Cheese Submarine",
      "Vegetable Submarine",
      "BBQ Chicken Submarine",
      "Chicken & Cheese Submarine",
      "Seafood Submarine",
      "Spicy Chicken Submarine",
    ],
  },

  {
    id: "jellies",
    name: "Jellies",
    emoji: "🍮",
    items: [
      "Strawberry Jelly",
      "Mango Jelly",
      "Orange Jelly",
      "Pineapple Jelly",
      "Mixed Fruit Jelly",
      "Milk Jelly",
      "Layered Rainbow Jelly",
      "Fruit & Custard Jelly",
    ],
  },

  {
    id: "chop-suey",
    name: "Chop Suey",
    emoji: "🍲",
    items: [
      "Chicken Chop Suey",
      "Beef Chop Suey",
      "Pork Chop Suey",
      "Seafood Chop Suey",
      "Vegetable Chop Suey",
      "Mixed Chop Suey",
      "Prawns Chop Suey",
      "Cuttlefish Chop Suey",
    ],
  },

  {
    id: "sri-lankan",
    name: "Sri Lankan Specials",
    emoji: "🇱🇰",
    items: [
      "Lamprais",
      "String Hoppers & Chicken Curry",
      "String Hoppers & Fish Curry",
      "Pittu & Chicken Curry",
      "Pittu & Fish Curry",
      "Coconut Roti & Lunu Miris",
      "Pol Roti & Chicken Curry",
      "Kiribath & Lunu Miris",
      "Kiribath & Fish Curry",
      "Hoppers with Seeni Sambol",
      "Kola Kenda",
      "Traditional Village Rice & Curry",
    ],
  },

  {
    id: "pizza",
    name: "Pizza",
    emoji: "🍕",
    items: [
      "Margherita Pizza",
      "Chicken Pizza",
      "BBQ Chicken Pizza",
      "Seafood Pizza",
      "Cheese Pizza",
      "Vegetable Pizza",
      "Spicy Chicken Pizza",
      "Prawns Pizza",
    ],
  },

  {
    id: "burgers",
    name: "Burgers",
    emoji: "🍔",
    items: [
      "Crispy Chicken Burger",
      "Grilled Chicken Burger",
      "Beef Burger",
      "Double Beef Burger",
      "Cheese Burger",
      "Chicken Cheese Burger",
      "Fish Burger",
      "Vegetable Burger",
    ],
  },

  {
    id: "snacks",
    name: "Short Eats & Snacks",
    emoji: "🍟",
    items: [
      "French Fries",
      "Chicken Nuggets",
      "Fish Fingers",
      "Chicken Wings",
      "Vegetable Rolls",
      "Fish Rolls",
      "Chicken Rolls",
      "Vegetable Samosa",
      "Chicken Samosa",
      "Cutlets",
    ],
  },

  {
    id: "soups",
    name: "Soups",
    emoji: "🍲",
    items: [
      "Chicken Soup",
      "Vegetable Soup",
      "Seafood Soup",
      "Mushroom Soup",
      "Sweet Corn Soup",
      "Chicken & Corn Soup",
      "Hot & Sour Soup",
      "Cream of Chicken Soup",
    ],
  },

  {
    id: "salads",
    name: "Salads",
    emoji: "🥗",
    items: [
      "Garden Salad",
      "Chicken Salad",
      "Tuna Salad",
      "Seafood Salad",
      "Egg Salad",
      "Fruit Salad",
      "Cucumber Salad",
      "Mixed Vegetable Salad",
    ],
  },
];

/* =========================================================
   FOOD IMAGES
   ========================================================= */

const foodImages = {
  rice: [
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=90",
    "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=90",
  ],

  kottu: [
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=90",
    "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=90",
  ],

  "rice-curry": [
    "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=90",
  ],

  chicken: [
    "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=90",
    "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=900&q=90",
  ],

  fish: [
    "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=90",
  ],

  egg: [
    "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=90",
  ],

  cuttlefish: [
    "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=90",
  ],

  pork: [
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=90",
  ],

  beef: [
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=90",
  ],

  desserts: [
    "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=90",
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=90",
  ],

  prawns: [
    "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=900&q=90",
  ],

  mojitos: [
    "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=900&q=90",
  ],

  drinks: [
    "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=90",
    "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=90",
  ],

  noodles: [
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=90",
  ],

  hoppers: [
    "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=90",
  ],

  sandwiches: [
    "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=90",
  ],

  submarines: [
    "https://images.unsplash.com/photo-1555072956-7758afb20e8f?auto=format&fit=crop&w=900&q=90",
  ],

  jellies: [
    "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=90",
  ],

  "chop-suey": [
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=90",
  ],

  "sri-lankan": [
    "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=90",
  ],

  pizza: [
    "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=90",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=90",
  ],

  burgers: [
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=90",
  ],

  snacks: [
    "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=90",
  ],

  soups: [
    "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=90",
  ],

  salads: [
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=90",
  ],
};

function getFoodImage(categoryId, index) {
  const categoryImages =
    foodImages[categoryId] ||
    foodImages.rice;

  return categoryImages[
    index %
      categoryImages.length
  ];
}

/* =========================================================
   CREATE FOOD DETAILS
   ========================================================= */

function createFoodItem(
  category,
  name,
  index
) {
  const basePrice =
    750 +
    ((index + category.name.length) %
      9) *
      250;

  const rating =
    (
      4.3 +
      ((index + category.name.length) %
        7) /
        10
    ).toFixed(1);

  return {
    id: `${category.id}-${index}`,
    categoryId: category.id,
    categoryName: category.name,
    emoji: category.emoji,
    name,

    description:
      `Freshly prepared ${name.toLowerCase()} with premium ingredients and Centuria's signature flavours.`,

    rating,

    reviews:
      24 +
      ((index + 1) * 11) %
        130,

    price: basePrice,

    image: getFoodImage(
      category.id,
      index
    ),
  };
}

/* =========================================================
   COMPONENT
   ========================================================= */

function FoodsPage() {
  const navigate =
    useNavigate();

  const categoryScrollRef =
    useRef(null);

  const [
    selectedCategory,
    setSelectedCategory,
  ] =
    useState("all");

  const [
    searchTerm,
    setSearchTerm,
  ] =
    useState("");

  const [
    cartCount,
    setCartCount,
  ] =
    useState(() => {
      try {
        return JSON.parse(
          localStorage.getItem(
            "centuriaFoodCart"
          ) || "[]"
        ).length;
      } catch {
        return 0;
      }
    });

  /* ===============================================
     BUILD ALL FOOD OBJECTS
     =============================================== */

  const categoriesWithFoods =
    useMemo(() => {
      return foodCategories.map(
        (category) => ({
          ...category,

          foods:
            category.items.map(
              (
                item,
                index
              ) =>
                createFoodItem(
                  category,
                  item,
                  index
                )
            ),
        })
      );
    }, []);

  /* ===============================================
     SEARCH FILTER
     =============================================== */

  const searchKeyword =
    searchTerm
      .trim()
      .toLowerCase();

  /* ===============================================
     SELECT CATEGORY
     =============================================== */

  const handleCategoryClick =
    (categoryId) => {
      setSelectedCategory(
        categoryId
      );

      setSearchTerm("");

      window.scrollTo({
        top: 170,
        behavior: "smooth",
      });
    };

  /* ===============================================
     CATEGORY BAR SCROLL
     =============================================== */

  const scrollCategories =
    (direction) => {
      categoryScrollRef.current?.scrollBy({
        left:
          direction ===
          "right"
            ? 420
            : -420,

        behavior: "smooth",
      });
    };

  /* ===============================================
     ADD CART
     =============================================== */

  const addToCart =
    (food) => {
      try {
        const existing =
          JSON.parse(
            localStorage.getItem(
              "centuriaFoodCart"
            ) || "[]"
          );

        const found =
          existing.find(
            (item) =>
              item.id ===
              food.id
          );

        let updated;

        if (found) {
          updated =
            existing.map(
              (item) =>
                item.id ===
                food.id
                  ? {
                      ...item,
                      quantity:
                        (
                          item.quantity ||
                          1
                        ) + 1,
                    }
                  : item
            );
        } else {
          updated = [
            ...existing,

            {
              ...food,
              quantity: 1,
            },
          ];
        }

        localStorage.setItem(
          "centuriaFoodCart",
          JSON.stringify(
            updated
          )
        );

        setCartCount(
          updated.length
        );
      } catch {
        console.log(
          "Cart storage error"
        );
      }
    };

  /* ===============================================
     SINGLE CATEGORY
     =============================================== */

  const activeCategory =
    categoriesWithFoods.find(
      (category) =>
        category.id ===
        selectedCategory
    );

  /* ===============================================
     SEARCH ALL RESULTS
     =============================================== */

  const globalSearchResults =
    useMemo(() => {
      if (!searchKeyword) {
        return [];
      }

      return categoriesWithFoods.flatMap(
        (category) =>
          category.foods.filter(
            (food) =>
              food.name
                .toLowerCase()
                .includes(
                  searchKeyword
                ) ||
              food.categoryName
                .toLowerCase()
                .includes(
                  searchKeyword
                )
          )
      );
    }, [
      categoriesWithFoods,
      searchKeyword,
    ]);

  return (
    <main className="foods-page">

      {/* ===============================================
          PAGE TOP HEADER
      =============================================== */}

      <header className="foods-page-header">

        <button
          type="button"
          className="foods-back-button"
          onClick={() =>
            navigate(
              "/dashboard/customer"
            )
          }
        >
          <ArrowLeft
            size={19}
          />

          Dashboard
        </button>

        <Link
          to="/dashboard/customer"
          className="foods-brand"
        >
          <img
            src="/images/centuria-header-logo.png"
            alt="Centuria"
          />

          <div>
            <strong>
              CENTURIA
            </strong>

            <span>
              LAKE RESORT
            </span>
          </div>
        </Link>

        <button
          type="button"
          className="foods-cart-button"
        >
          <ShoppingCart
            size={21}
          />

          <span>
            Food Cart
          </span>

          {cartCount > 0 && (
            <strong>
              {cartCount}
            </strong>
          )}
        </button>

      </header>

      {/* ===============================================
          HERO
      =============================================== */}

      <section className="foods-hero">

        <div className="foods-hero-overlay" />

        <div className="foods-hero-content">

          <span>
            CHEF SELECTED MENU
          </span>

          <h1>
            Discover Our{" "}
            <em>
              Delicious
            </em>{" "}
            Foods
          </h1>

          <p>
            Explore authentic
            Sri Lankan favourites,
            international dishes,
            desserts, drinks and
            resort specialties
            prepared fresh for every
            guest.
          </p>

          <div className="foods-hero-badges">

            <span>
              25 Categories
            </span>

            <span>
              250+ Choices
            </span>

            <span>
              Fresh Daily
            </span>

          </div>

        </div>

      </section>

      {/* ===============================================
          STICKY CATEGORY / SEARCH AREA
      =============================================== */}

      <section className="foods-filter-section">

        <div className="foods-filter-container">

          {/* SEARCH */}

          <div className="foods-search-box">

            <Search
              size={21}
            />

            <input
              type="search"
              value={
                searchTerm
              }
              placeholder="Search rice, chicken, pizza, drinks..."
              onChange={(
                event
              ) =>
                setSearchTerm(
                  event.target.value
                )
              }
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() =>
                  setSearchTerm(
                    ""
                  )
                }
              >
                <X
                  size={17}
                />
              </button>
            )}

          </div>

          {/* SWIPE CATEGORY BAR */}

          <div className="food-category-scroll-wrapper">

            <button
              type="button"
              className="food-category-arrow"
              onClick={() =>
                scrollCategories(
                  "left"
                )
              }
            >
              <ChevronLeft
                size={20}
              />
            </button>

            <div
              className="food-category-scroll"
              ref={
                categoryScrollRef
              }
            >

              <button
                type="button"
                className={
                  selectedCategory ===
                  "all"
                    ? "food-category-pill active"
                    : "food-category-pill"
                }
                onClick={() =>
                  handleCategoryClick(
                    "all"
                  )
                }
              >
                <UtensilsCrossed
                  size={17}
                />

                All Foods
              </button>

              {foodCategories.map(
                (
                  category
                ) => (
                  <button
                    key={
                      category.id
                    }
                    type="button"
                    className={
                      selectedCategory ===
                      category.id
                        ? "food-category-pill active"
                        : "food-category-pill"
                    }
                    onClick={() =>
                      handleCategoryClick(
                        category.id
                      )
                    }
                  >
                    <span>
                      {
                        category.emoji
                      }
                    </span>

                    {
                      category.name
                    }
                  </button>
                )
              )}

            </div>

            <button
              type="button"
              className="food-category-arrow"
              onClick={() =>
                scrollCategories(
                  "right"
                )
              }
            >
              <ChevronRight
                size={20}
              />
            </button>

          </div>

        </div>

      </section>

      {/* ===============================================
          MAIN CONTENT
      =============================================== */}

      <section className="foods-content">

        {/* =============================================
            SEARCH RESULTS
        ============================================= */}

        {searchKeyword && (

          <section className="food-main-category-section">

            <div className="food-section-title">

              <div>
                <span>
                  SEARCH RESULTS
                </span>

                <h2>
                  Foods matching
                  “{searchTerm}”
                </h2>
              </div>

              <strong>
                {
                  globalSearchResults.length
                }{" "}
                items
              </strong>

            </div>

            {globalSearchResults.length >
            0 ? (

              <div className="food-cards-grid">

                {globalSearchResults.map(
                  (food) => (
                    <FoodCard
                      key={
                        food.id
                      }
                      food={
                        food
                      }
                      onAdd={
                        addToCart
                      }
                    />
                  )
                )}

              </div>

            ) : (

              <div className="food-empty">

                <Search
                  size={42}
                />

                <h3>
                  No food found
                </h3>

                <p>
                  Try another food
                  name or category.
                </p>

              </div>

            )}

          </section>

        )}

        {/* =============================================
            SELECTED CATEGORY - SHOW ALL
        ============================================= */}

        {!searchKeyword &&
          selectedCategory !==
            "all" &&
          activeCategory && (

            <section className="food-main-category-section">

              <div className="food-category-banner">

                <div className="category-banner-icon">
                  {
                    activeCategory.emoji
                  }
                </div>

                <div>
                  <span>
                    CENTURIA FOOD MENU
                  </span>

                  <h2>
                    {
                      activeCategory.name
                    }
                  </h2>

                  <p>
                    View all{" "}
                    {
                      activeCategory.foods
                        .length
                    }{" "}
                    menu items in this
                    category.
                  </p>
                </div>

              </div>

              <div className="food-cards-grid">

                {activeCategory.foods.map(
                  (food) => (
                    <FoodCard
                      key={
                        food.id
                      }
                      food={
                        food
                      }
                      onAdd={
                        addToCart
                      }
                    />
                  )
                )}

              </div>

            </section>

          )}

        {/* =============================================
            ALL CATEGORIES
            FIRST 6 FROM EACH
        ============================================= */}

        {!searchKeyword &&
          selectedCategory ===
            "all" && (

            <>

              {categoriesWithFoods.map(
                (
                  category
                ) => (

                  <section
                    className="food-main-category-section"
                    key={
                      category.id
                    }
                  >

                    <div className="food-section-title">

                      <div>

                        <span>
                          {
                            category.emoji
                          }{" "}
                          FOOD CATEGORY
                        </span>

                        <h2>
                          {
                            category.name
                          }
                        </h2>

                        <p>
                          Freshly
                          prepared,
                          beautifully
                          served and
                          ready to
                          order.
                        </p>

                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleCategoryClick(
                            category.id
                          )
                        }
                      >
                        See All{" "}

                        {
                          category.name
                        }

                        <ArrowRight
                          size={17}
                        />
                      </button>

                    </div>

                    <div className="food-cards-grid">

                      {category.foods
                        .slice(
                          0,
                          6
                        )
                        .map(
                          (
                            food
                          ) => (
                            <FoodCard
                              key={
                                food.id
                              }
                              food={
                                food
                              }
                              onAdd={
                                addToCart
                              }
                            />
                          )
                        )}

                    </div>

                  </section>

                )
              )}

            </>

          )}

      </section>

    </main>
  );
}

/* =========================================================
   FOOD CARD
   ========================================================= */

function FoodCard({
  food,
  onAdd,
}) {
  return (
    <article className="centuria-food-card">

      <div className="centuria-food-image">

        <img
          src={
            food.image
          }
          alt={
            food.name
          }
          loading="lazy"
        />

        <span className="food-category-tag">
          {
            food.emoji
          }{" "}
          {
            food.categoryName
          }
        </span>

        <div className="food-rating-badge">
          <Star
            size={14}
            fill="currentColor"
          />

          {
            food.rating
          }
        </div>

      </div>

      <div className="centuria-food-card-body">

        <h3>
          {
            food.name
          }
        </h3>

        <p>
          {
            food.description
          }
        </p>

        <div className="food-review-line">

          <div>
            <Star
              size={15}
              fill="currentColor"
            />

            <strong>
              {
                food.rating
              }
            </strong>

            <span>
              (
              {
                food.reviews
              }{" "}
              Reviews)
            </span>
          </div>

        </div>

        <div className="food-price-row">

          <div>

            <small>
              Price
            </small>

            <strong>
              LKR{" "}
              {
                food.price.toLocaleString()
              }
            </strong>

          </div>

          <button
            type="button"
            className="food-cart-circle"
            onClick={() =>
              onAdd(
                food
              )
            }
          >
            <ShoppingCart
              size={19}
            />
          </button>

        </div>

        <button
          type="button"
          className="food-add-button"
          onClick={() =>
            onAdd(
              food
            )
          }
        >
          Add to Cart

          <ArrowRight
            size={17}
          />
        </button>

      </div>

    </article>
  );
}

export default FoodsPage;