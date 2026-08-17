import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Heart,
  Search,
  Sparkles,
  Star,
  UsersRound,
  X,
} from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import "./SpaPage.css";

/* =========================================================
   6 LARGE SPA HERO SLIDES
   ========================================================= */

const spaHeroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1900&q=92",
    eyebrow:
      "CENTURIA WELLNESS",
    title:
      "Relax. Restore. Reconnect.",
    text:
      "Escape into a calm world of massage, beauty and wellness experiences designed for your Centuria resort stay.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1900&q=92",
    eyebrow:
      "SIGNATURE MASSAGE",
    title:
      "Premium Body Therapy",
    text:
      "Enjoy deeply relaxing treatments with aromatherapy oils, expert therapists and peaceful surroundings.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1900&q=92",
    eyebrow:
      "BEAUTY & GLOW",
    title:
      "Radiance for Every Guest",
    text:
      "Professional facial and beauty rituals for women, men and younger guests using carefully selected treatments.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1900&q=92",
    eyebrow:
      "FACIAL CARE",
    title:
      "Refresh Your Natural Glow",
    text:
      "Hydrating, cleansing and brightening facial experiences created for different skin needs.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1900&q=92",
    eyebrow:
      "COUPLES & FAMILY",
    title:
      "Wellness Together",
    text:
      "Share peaceful spa moments with couples, family members and special resort wellness packages.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1900&q=92",
    eyebrow:
      "HOLISTIC WELLNESS",
    title:
      "Body, Mind & Balance",
    text:
      "Complete your stay with calming rituals, body scrubs, head massage and wellness therapies.",
  },
];

/* =========================================================
   4 SPA CATEGORIES / 4 PACKAGES EACH
   ========================================================= */

const spaCategories = [
  {
    id: "massage",
    name: "Massage Therapy",
    icon: "🌿",
    description:
      "Relaxing full-body and targeted massage experiences.",
    packages: [
      {
        id: "massage-1",
        name: "Aromatherapy Full Body Massage",
        audience: "Women & Men",
        duration: "60 min",
        rating: "4.9",
        price: 9500,
        image:
          "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=90",
        details:
          "A relaxing full-body massage using aromatic oils to ease tension and support deep relaxation.",
      },
      {
        id: "massage-2",
        name: "Deep Tissue Recovery",
        audience: "Men & Women",
        duration: "75 min",
        rating: "4.8",
        price: 11500,
        image:
          "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=900&q=90",
        details:
          "Firm-pressure massage focused on tired muscles, shoulders, back and legs after travel or activities.",
      },
      {
        id: "massage-3",
        name: "Relaxing Back & Shoulder Massage",
        audience: "Adults",
        duration: "45 min",
        rating: "4.7",
        price: 7000,
        image:
          "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=90",
        details:
          "A focused massage treatment designed to release neck, shoulder and upper-back tension.",
      },
      {
        id: "massage-4",
        name: "Couples Serenity Massage",
        audience: "Couples",
        duration: "60 min",
        rating: "4.9",
        price: 18500,
        image:
          "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=90",
        details:
          "A peaceful shared spa experience for couples in a relaxing private treatment environment.",
      },
    ],
  },
  {
    id: "facial",
    name: "Facial & Skin Care",
    icon: "✨",
    description:
      "Professional cleansing, hydration and glow treatments.",
    packages: [
      {
        id: "facial-1",
        name: "Hydrating Glow Facial",
        audience: "Women",
        duration: "50 min",
        rating: "4.9",
        price: 8200,
        image:
          "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=90",
        details:
          "Hydrating facial treatment designed to refresh dry and tired-looking skin with a soft natural glow.",
      },
      {
        id: "facial-2",
        name: "Gentle Teen Facial",
        audience: "Girls & Boys",
        duration: "40 min",
        rating: "4.7",
        price: 6500,
        image:
          "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=90",
        details:
          "A gentle cleansing facial for younger guests with lightweight products and a calming spa routine.",
      },
      {
        id: "facial-3",
        name: "Men's Refresh Facial",
        audience: "Men",
        duration: "45 min",
        rating: "4.8",
        price: 7200,
        image:
          "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=90",
        details:
          "A refreshing men's facial focused on cleansing, hydration and post-travel skin comfort.",
      },
      {
        id: "facial-4",
        name: "Luxury Brightening Ritual",
        audience: "Women & Men",
        duration: "70 min",
        rating: "4.9",
        price: 10800,
        image:
          "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=900&q=90",
        details:
          "A longer premium facial ritual with cleansing, mask, massage and a brightening finishing treatment.",
      },
    ],
  },
  {
    id: "body",
    name: "Body & Beauty",
    icon: "🌸",
    description:
      "Scrubs, body care and beauty rituals for complete refreshment.",
    packages: [
      {
        id: "body-1",
        name: "Herbal Body Scrub",
        audience: "Women & Men",
        duration: "50 min",
        rating: "4.8",
        price: 8500,
        image:
          "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=90",
        details:
          "A refreshing full-body scrub using spa-inspired herbal ingredients followed by soothing moisturising care.",
      },
      {
        id: "body-2",
        name: "Foot Spa & Leg Refresh",
        audience: "All Guests",
        duration: "40 min",
        rating: "4.7",
        price: 5800,
        image:
          "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=900&q=90",
        details:
          "Foot soak, gentle exfoliation and massage treatment ideal after walking, safari tours or travel.",
      },
      {
        id: "body-3",
        name: "Luxury Hand & Nail Care",
        audience: "Women & Girls",
        duration: "45 min",
        rating: "4.8",
        price: 6200,
        image:
          "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=90",
        details:
          "A polished hand-care experience with gentle grooming, hydration and relaxing hand massage.",
      },
      {
        id: "body-4",
        name: "Gentle Grooming & Relax Package",
        audience: "Men & Boys",
        duration: "55 min",
        rating: "4.7",
        price: 7400,
        image:
          "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=90",
        details:
          "A comfortable resort grooming and relaxation package with skin, head and shoulder refreshment.",
      },
    ],
  },
  {
    id: "wellness",
    name: "Wellness Rituals",
    icon: "🪷",
    description:
      "Calming rituals for body, mind and complete resort wellness.",
    packages: [
      {
        id: "wellness-1",
        name: "Head Massage & Calm Ritual",
        audience: "All Guests",
        duration: "35 min",
        rating: "4.8",
        price: 5200,
        image:
          "https://images.unsplash.com/photo-1596178060810-72f53ce9a65c?auto=format&fit=crop&w=900&q=90",
        details:
          "A calming scalp, head and temple massage designed to support relaxation and quiet time.",
      },
      {
        id: "wellness-2",
        name: "Couples Wellness Escape",
        audience: "Couples",
        duration: "90 min",
        rating: "4.9",
        price: 24500,
        image:
          "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=900&q=90",
        details:
          "A premium couples ritual combining massage, relaxation time and a peaceful shared spa experience.",
      },
      {
        id: "wellness-3",
        name: "Family Relaxation Package",
        audience: "Family",
        duration: "75 min",
        rating: "4.8",
        price: 19800,
        image:
          "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=90",
        details:
          "A family-friendly wellness package with gentle relaxation options suitable for adults and younger guests.",
      },
      {
        id: "wellness-4",
        name: "Centuria Signature Wellness",
        audience: "Women & Men",
        duration: "120 min",
        rating: "5.0",
        price: 28500,
        image:
          "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=90",
        details:
          "Our complete signature spa journey combining massage, body care, facial refreshment and relaxation time.",
      },
    ],
  },
];

function SpaPage() {
  const navigate = useNavigate();
  const touchStartRef = useRef(null);
  const categoryScrollRef = useRef(null);

  const [heroIndex, setHeroIndex] =
    useState(0);

  const [activeCategory, setActiveCategory] =
    useState("all");

  const [search, setSearch] =
    useState("");

  const [selectedPackage, setSelectedPackage] =
    useState(null);

  const [savedPackages, setSavedPackages] =
    useState(() => {
      try {
        return JSON.parse(
          localStorage.getItem(
            "centuriaSavedSpaPackages"
          ) || "[]"
        );
      } catch {
        return [];
      }
    });

  useEffect(() => {
    const timer =
      window.setInterval(() => {
        setHeroIndex(
          (current) =>
            (current + 1) %
            spaHeroSlides.length
        );
      }, 4500);

    return () =>
      window.clearInterval(timer);
  }, []);

  const nextHero = () => {
    setHeroIndex(
      (current) =>
        (current + 1) %
        spaHeroSlides.length
    );
  };

  const previousHero = () => {
    setHeroIndex(
      (current) =>
        current === 0
          ? spaHeroSlides.length - 1
          : current - 1
    );
  };

  const handleTouchStart = (event) => {
    touchStartRef.current =
      event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartRef.current === null) {
      return;
    }

    const end =
      event.changedTouches[0].clientX;

    const difference =
      touchStartRef.current - end;

    if (Math.abs(difference) > 45) {
      if (difference > 0) {
        nextHero();
      } else {
        previousHero();
      }
    }

    touchStartRef.current = null;
  };

  const scrollCategories = (direction) => {
    categoryScrollRef.current?.scrollBy({
      left:
        direction === "right"
          ? 400
          : -400,
      behavior: "smooth",
    });
  };

  const toggleSave = (spaPackage) => {
    setSavedPackages((previous) => {
      const exists =
        previous.some(
          (item) =>
            item.id === spaPackage.id
        );

      const updated =
        exists
          ? previous.filter(
              (item) =>
                item.id !== spaPackage.id
            )
          : [
              ...previous,
              spaPackage,
            ];

      localStorage.setItem(
        "centuriaSavedSpaPackages",
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  const visibleCategories =
    useMemo(() => {
      const keyword =
        search
          .trim()
          .toLowerCase();

      return spaCategories
        .filter(
          (category) =>
            activeCategory === "all" ||
            category.id === activeCategory
        )
        .map((category) => ({
          ...category,

          packages:
            keyword
              ? category.packages.filter(
                  (spaPackage) =>
                    spaPackage.name
                      .toLowerCase()
                      .includes(keyword) ||
                    spaPackage.audience
                      .toLowerCase()
                      .includes(keyword) ||
                    spaPackage.details
                      .toLowerCase()
                      .includes(keyword)
                )
              : category.packages,
        }))
        .filter(
          (category) =>
            category.packages.length > 0
        );
    }, [
      activeCategory,
      search,
    ]);

  const currentHero =
    spaHeroSlides[heroIndex];

  const totalPackages =
    spaCategories.reduce(
      (total, category) =>
        total + category.packages.length,
      0
    );

  return (
    <main className="spa-page">
      {/* HEADER */}

      <header className="spa-header">
        <button
          type="button"
          className="spa-back-button"
          onClick={() =>
            navigate(
              "/dashboard/customer"
            )
          }
        >
          <ArrowLeft size={19} />
          Dashboard
        </button>

        <Link
          to="/dashboard/customer"
          className="spa-brand"
        >
          <img
            src="/images/centuria-header-logo.png"
            alt="Centuria Lake Resort"
          />

          <div>
            <strong>CENTURIA</strong>
            <span>SPA & WELLNESS</span>
          </div>
        </Link>

        <div className="spa-header-badge">
          <Sparkles size={18} />
          Luxury Wellness
        </div>
      </header>

      {/* ===================================================
          MAIN TOP AREA
          LEFT = 3/4 HERO
          RIGHT = 1/4 SPA STATISTICS
          =================================================== */}

      <section className="spa-top-layout">
        <section
          className="spa-hero"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {spaHeroSlides.map(
            (slide, index) => (
              <div
                key={slide.image}
                className={
                  index === heroIndex
                    ? "spa-hero-slide active"
                    : "spa-hero-slide"
                }
                style={{
                  backgroundImage:
                    `url(${slide.image})`,
                }}
              />
            )
          )}

          <div className="spa-hero-overlay" />

          <div className="spa-hero-content">
            <span>
              {currentHero.eyebrow}
            </span>

            <h1>
              {currentHero.title}
            </h1>

            <p>
              {currentHero.text}
            </p>

            <button
              type="button"
              onClick={() => {
                document
                  .querySelector(
                    ".spa-categories-section"
                  )
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
              }}
            >
              Explore Spa
              <ArrowRight size={18} />
            </button>
          </div>

          <button
            type="button"
            className="spa-hero-arrow spa-hero-left"
            onClick={previousHero}
          >
            <ChevronLeft size={26} />
          </button>

          <button
            type="button"
            className="spa-hero-arrow spa-hero-right"
            onClick={nextHero}
          >
            <ChevronRight size={26} />
          </button>

          <div className="spa-hero-dots">
            {spaHeroSlides.map(
              (slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  className={
                    index === heroIndex
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setHeroIndex(index)
                  }
                />
              )
            )}
          </div>
        </section>

        {/* SPA STATISTICS CARD */}

        <aside className="spa-statistics-card">
          <div className="spa-statistics-heading">
            <div className="spa-statistics-heading-icon">
              <Sparkles size={22} />
            </div>

            <div>
              <span>
                CENTURIA WELLNESS
              </span>

              <h2>
                Spa Overview
              </h2>
            </div>
          </div>

          <p className="spa-statistics-description">
            Luxury treatments, experienced care and peaceful resort wellness for every guest.
          </p>

          <div className="spa-stat-grid">
            <article className="spa-stat-box stat-one">
              <div>
                <Sparkles size={20} />
              </div>

              <strong>
                04
              </strong>

              <span>
                Spa Categories
              </span>
            </article>

            <article className="spa-stat-box stat-two">
              <div>
                <CalendarDays size={20} />
              </div>

              <strong>
                {totalPackages}
              </strong>

              <span>
                Spa Packages
              </span>
            </article>

            <article className="spa-stat-box stat-three">
              <div>
                <Star size={20} fill="currentColor" />
              </div>

              <strong>
                4.9
              </strong>

              <span>
                Guest Rating
              </span>
            </article>

            <article className="spa-stat-box stat-four">
              <div>
                <Heart size={20} />
              </div>

              <strong>
                {savedPackages.length
                  .toString()
                  .padStart(2, "0")}
              </strong>

              <span>
                Saved Treatments
              </span>
            </article>
          </div>

          <div className="spa-hours-card">
            <div className="spa-hours-icon">
              <Clock3 size={21} />
            </div>

            <div>
              <span>
                OPEN DAILY
              </span>

              <strong>
                8:00 AM – 10:00 PM
              </strong>
            </div>
          </div>

          <div className="spa-service-points">
            <div>
              <CheckCircle2 size={17} />
              Professional Therapists
            </div>

            <div>
              <CheckCircle2 size={17} />
              Private Treatment Rooms
            </div>

            <div>
              <CheckCircle2 size={17} />
              Women, Men & Family Care
            </div>
          </div>

          <button
            type="button"
            className="spa-stat-book-button"
            onClick={() => {
              document
                .querySelector(
                  ".spa-categories-section"
                )
                ?.scrollIntoView({
                  behavior: "smooth",
                });
            }}
          >
            <CalendarDays size={18} />
            Explore Treatments
            <ArrowRight size={17} />
          </button>
        </aside>
      </section>

      {/* SEARCH + CATEGORY BAR */}

      <section className="spa-categories-section">
        <div className="spa-search">
          <Search size={20} />

          <input
            value={search}
            placeholder="Search massage, facial, couples, men, women..."
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
          />

          {search && (
            <button
              type="button"
              onClick={() =>
                setSearch("")
              }
            >
              <X size={17} />
            </button>
          )}
        </div>

        <div className="spa-category-scroll-wrapper">
          <button
            type="button"
            className="spa-category-arrow"
            onClick={() =>
              scrollCategories("left")
            }
          >
            <ChevronLeft size={20} />
          </button>

          <div
            className="spa-category-scroll"
            ref={categoryScrollRef}
          >
            <button
              type="button"
              className={
                activeCategory === "all"
                  ? "spa-category-pill active"
                  : "spa-category-pill"
              }
              onClick={() =>
                setActiveCategory("all")
              }
            >
              <Sparkles size={17} />
              All Spa
            </button>

            {spaCategories.map(
              (category) => (
                <button
                  key={category.id}
                  type="button"
                  className={
                    activeCategory ===
                    category.id
                      ? "spa-category-pill active"
                      : "spa-category-pill"
                  }
                  onClick={() =>
                    setActiveCategory(
                      category.id
                    )
                  }
                >
                  <span>
                    {category.icon}
                  </span>

                  {category.name}
                </button>
              )
            )}
          </div>

          <button
            type="button"
            className="spa-category-arrow"
            onClick={() =>
              scrollCategories("right")
            }
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* SPA CATEGORY CONTENT */}

      <section className="spa-content">
        {visibleCategories.length === 0 ? (
          <div className="spa-empty">
            <Search size={42} />

            <h3>
              No spa package found
            </h3>

            <p>
              Try another treatment,
              category or guest type.
            </p>
          </div>
        ) : (
          visibleCategories.map(
            (category) => (
              <section
                className="spa-category-section"
                key={category.id}
              >
                <div className="spa-category-heading">
                  <div className="spa-category-heading-icon">
                    {category.icon}
                  </div>

                  <div>
                    <span>
                      CENTURIA SPA CATEGORY
                    </span>

                    <h2>
                      {category.name}
                    </h2>

                    <p>
                      {category.description}
                    </p>
                  </div>

                  <strong>
                    {category.packages.length}
                    {" "}
                    Packages
                  </strong>
                </div>

                <div className="spa-package-grid">
                  {category.packages.map(
                    (spaPackage) => (
                      <SpaPackageCard
                        key={
                          spaPackage.id
                        }
                        spaPackage={
                          spaPackage
                        }
                        saved={
                          savedPackages.some(
                            (item) =>
                              item.id ===
                              spaPackage.id
                          )
                        }
                        onSave={() =>
                          toggleSave(
                            spaPackage
                          )
                        }
                        onView={() =>
                          setSelectedPackage(
                            spaPackage
                          )
                        }
                      />
                    )
                  )}
                </div>
              </section>
            )
          )
        )}
      </section>

      {/* FOOTER */}

      <footer className="spa-footer">
        <div className="spa-footer-line" />

        <div className="spa-footer-inner">
          <div>
            <h3>
              Centuria Spa & Wellness
            </h3>

            <p>
              Relaxation, beauty and wellness at Centuria Lake Resort Udawalawe.
            </p>
          </div>

          <div>
            <Link to="/dashboard/customer">
              Dashboard
            </Link>

            <Link to="/foods">
              Foods
            </Link>

            <Link to="/rooms">
              Rooms
            </Link>

            <Link to="/tours">
              Tours
            </Link>

            <Link to="/contact">
              Contact
            </Link>
          </div>
        </div>

        <div className="spa-footer-bottom">
          © 2026 Centuria Lake Resort Udawalawe
        </div>
      </footer>

      {/* SPA PACKAGE POPUP */}

      {selectedPackage && (
        <div
          className="spa-modal-backdrop"
          onMouseDown={() =>
            setSelectedPackage(null)
          }
        >
          <div
            className="spa-modal"
            onMouseDown={(event) =>
              event.stopPropagation()
            }
          >
            <button
              type="button"
              className="spa-modal-close"
              onClick={() =>
                setSelectedPackage(null)
              }
            >
              <X size={21} />
            </button>

            <img
              src={
                selectedPackage.image
              }
              alt={
                selectedPackage.name
              }
            />

            <div className="spa-modal-body">
              <span>
                SPA PACKAGE DETAILS
              </span>

              <h2>
                {selectedPackage.name}
              </h2>

              <p>
                {selectedPackage.details}
              </p>

              <div className="spa-modal-meta">
                <span>
                  <Clock3 size={16} />
                  {selectedPackage.duration}
                </span>

                <span>
                  <Star
                    size={16}
                    fill="currentColor"
                  />
                  {selectedPackage.rating}
                </span>

                <span>
                  <UsersRound size={16} />
                  {selectedPackage.audience}
                </span>
              </div>

              <div className="spa-modal-bottom">
                <div>
                  <small>
                    Package Price
                  </small>

                  <strong>
                    LKR{" "}
                    {selectedPackage.price.toLocaleString()}
                  </strong>
                </div>

                <button type="button">
                  <CalendarDays size={18} />
                  Book Spa
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function SpaPackageCard({
  spaPackage,
  saved,
  onSave,
  onView,
}) {
  return (
    <article className="spa-package-card">
      <div className="spa-package-image">
        <img
          src={spaPackage.image}
          alt={spaPackage.name}
          loading="lazy"
        />

        <span>
          {spaPackage.audience}
        </span>

        <button
          type="button"
          className={
            saved
              ? "spa-save active"
              : "spa-save"
          }
          onClick={onSave}
        >
          <Heart
            size={18}
            fill={
              saved
                ? "currentColor"
                : "none"
            }
          />
        </button>
      </div>

      <div className="spa-package-body">
        <div className="spa-package-rating">
          <Star
            size={15}
            fill="currentColor"
          />

          {spaPackage.rating}
        </div>

        <h3>
          {spaPackage.name}
        </h3>

        <p>
          {spaPackage.details}
        </p>

        <div className="spa-package-meta">
          <span>
            <Clock3 size={15} />
            {spaPackage.duration}
          </span>

          <span>
            <Sparkles size={15} />
            Premium Care
          </span>
        </div>

        <div className="spa-package-footer">
          <div>
            <small>
              From
            </small>

            <strong>
              LKR{" "}
              {spaPackage.price.toLocaleString()}
            </strong>
          </div>

          <button
            type="button"
            onClick={onView}
          >
            View Package
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default SpaPage;
