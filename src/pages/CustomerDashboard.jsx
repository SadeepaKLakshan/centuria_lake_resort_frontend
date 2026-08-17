import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  ArrowRight,
  BedDouble,
  Bell,
  CalendarDays,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  CreditCard,
  Gift,
  Headphones,
  Heart,
  Home,
  LogOut,
  Mail,
  Map,
  MapPin,
  Package,
  Pencil,
  Phone,
  Save,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  UserRound,
  UtensilsCrossed,
  X,
} from "lucide-react";

import CustomerWelcomeSplash from "./CustomerWelcomeSplash";
import "./CustomerDashboard.css";

/* =========================================================
   HERO SLIDER
   ========================================================= */

const heroSlides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1800&q=95",
    smallTitle: "Welcome back,",
    titleType: "customer",
    description:
      "Discover comfort, nature and unforgettable experiences at Centuria Lake Resort.",
    button: "Explore Now",
    link: "/rooms",
  },

  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=95",
    smallTitle: "Luxury Stay",
    title: "Rooms & Suites",
    description:
      "Relax in elegant rooms and suites surrounded by breathtaking natural beauty.",
    button: "View Rooms",
    link: "/rooms",
  },

  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1800&q=95",
    smallTitle: "Delicious Dining",
    title: "Taste Centuria",
    description:
      "Taste carefully prepared Sri Lankan and international cuisine from our resort kitchen.",
    button: "View Foods",
    link: "/foods",
  },

  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=95",
    smallTitle: "Explore Udawalawe",
    title: "Safari Adventures",
    description:
      "Experience unforgettable wildlife adventures, safari tours and beautiful destinations.",
    button: "Explore Tours",
    link: "/tours",
  },

  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1800&q=95",
    smallTitle: "Relax & Rejuvenate",
    title: "Spa & Wellness",
    description:
      "Restore your body and mind with luxurious Centuria spa and wellness experiences.",
    button: "View Spa",
    link: "/spa",
  },
];

/* =========================================================
   QUICK SERVICES
   ========================================================= */

const customerServices = [
  {
    id: 1,
    title: "Foods",
    description: "Delicious meals delivered to you",
    icon: UtensilsCrossed,
    link: "/foods",
    className: "service-food",
  },

  {
    id: 2,
    title: "Rooms",
    description: "Comfortable stays for relax & enjoy",
    icon: BedDouble,
    link: "/rooms",
    className: "service-room",
  },

  {
    id: 3,
    title: "Tours",
    description: "Explore amazing destinations",
    icon: Map,
    link: "/tours",
    className: "service-tour",
  },

  {
    id: 4,
    title: "Spa",
    description: "Relax your mind & body",
    icon: Sparkles,
    link: "/spa",
    className: "service-spa",
  },

  {
    id: 5,
    title: "Contact",
    description: "We're here to help you",
    icon: Headphones,
    link: "/contact",
    className: "service-contact",
  },
];

/* =========================================================
   SAVED PACKAGES
   ========================================================= */

const savedPackages = [
  {
    id: 1,
    type: "Tour",
    title: "Udawalawe Safari Adventure",
    subtitle: "Udawalawe National Park",
    price: "LKR 18,500",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=90",
    className: "saved-tour",
  },

  {
    id: 2,
    type: "Room",
    title: "Lake View Deluxe Room",
    subtitle: "Centuria Lake Resort",
    price: "LKR 24,000",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=90",
    className: "saved-room",
  },

  {
    id: 3,
    type: "Spa",
    title: "Relax & Rejuvenate Spa",
    subtitle: "Full Body Relaxation",
    price: "LKR 9,500",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=90",
    className: "saved-spa",
  },

  {
    id: 4,
    type: "Package",
    title: "Family Fun Package",
    subtitle: "Activities & Stay",
    price: "LKR 36,000",
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=90",
    className: "saved-package",
  },
];

/* =========================================================
   SESSION
   ========================================================= */

function readCustomerSession() {
  const local =
    localStorage.getItem("centuriaUserSession");

  const session =
    sessionStorage.getItem("centuriaUserSession");

  try {
    return JSON.parse(local || session || "{}");
  } catch {
    return {};
  }
}

/* =========================================================
   CUSTOMER DASHBOARD
   ========================================================= */

function CustomerDashboard() {
  const navigate = useNavigate();

  const touchStart = useRef(null);
  const profileImageInputRef = useRef(null);

  const initialSession = useMemo(
    () => readCustomerSession(),
    []
  );

  /* =======================================================
     SPLASH + HERO
     ======================================================= */

  const [showSplash, setShowSplash] =
    useState(true);

  const [heroIndex, setHeroIndex] =
    useState(0);

  const [savedIds, setSavedIds] =
    useState(
      savedPackages.map(
        (item) => item.id
      )
    );

  /* =======================================================
     PROFILE STATES
     ======================================================= */

  const savedPermanentProfile =
    useMemo(() => {
      try {
        return JSON.parse(
          localStorage.getItem(
            "centuriaCustomerProfile"
          ) || "{}"
        );
      } catch {
        return {};
      }
    }, []);

  const [profile, setProfile] =
    useState({
      fullName:
        savedPermanentProfile.fullName ||
        initialSession.fullName ||
        initialSession.name ||
        initialSession.email?.split("@")[0] ||
        "Customer",

      email:
        savedPermanentProfile.email ||
        initialSession.email ||
        "customer@centuria.lk",

      phone:
        savedPermanentProfile.phone ||
        initialSession.phone ||
        "",

      address:
        savedPermanentProfile.address ||
        initialSession.address ||
        "",

      profileImage:
        savedPermanentProfile.profileImage ||
        "",
    });

  const [profileForm, setProfileForm] =
    useState(profile);

  const [
    profileModalOpen,
    setProfileModalOpen,
  ] = useState(false);

  const [
    profileEditMode,
    setProfileEditMode,
  ] = useState(false);

  const [
    profileSaved,
    setProfileSaved,
  ] = useState(false);

  /* =======================================================
     VALUES
     ======================================================= */

  const customerName =
    profile.fullName || "Customer";

  const customerEmail =
    profile.email ||
    "customer@centuria.lk";

  const firstLetter =
    customerName
      .charAt(0)
      .toUpperCase();

  const closeSplash =
    useCallback(() => {
      setShowSplash(false);
    }, []);

  /* =======================================================
     HERO AUTO SLIDE
     ======================================================= */

  useEffect(() => {
    const timer =
      window.setInterval(() => {
        setHeroIndex(
          (previous) =>
            (previous + 1) %
            heroSlides.length
        );
      }, 5000);

    return () =>
      window.clearInterval(timer);
  }, []);

  const nextHero = () => {
    setHeroIndex(
      (previous) =>
        (previous + 1) %
        heroSlides.length
    );
  };

  const previousHero = () => {
    setHeroIndex(
      (previous) =>
        previous === 0
          ? heroSlides.length - 1
          : previous - 1
    );
  };

  const handleTouchStart = (event) => {
    touchStart.current =
      event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (
      touchStart.current === null
    ) {
      return;
    }

    const end =
      event.changedTouches[0]
        .clientX;

    const difference =
      touchStart.current - end;

    if (
      Math.abs(difference) > 45
    ) {
      if (difference > 0) {
        nextHero();
      } else {
        previousHero();
      }
    }

    touchStart.current = null;
  };

  /* =======================================================
     SAVED ITEMS
     ======================================================= */

  const toggleSaved = (id) => {
    setSavedIds((previous) =>
      previous.includes(id)
        ? previous.filter(
            (itemId) =>
              itemId !== id
          )
        : [...previous, id]
    );
  };

  /* =======================================================
     OPEN PROFILE POPUP
     ======================================================= */

  const openProfileModal = () => {
    setProfileForm(profile);

    setProfileEditMode(false);

    setProfileSaved(false);

    setProfileModalOpen(true);
  };

  const closeProfileModal = () => {
    setProfileModalOpen(false);

    setProfileEditMode(false);

    setProfileForm(profile);
  };

  /* =======================================================
     EDIT PROFILE
     ======================================================= */

  const handleProfileInputChange =
    (event) => {
      const {
        name,
        value,
      } =
        event.target;

      setProfileForm(
        (previous) => ({
          ...previous,
          [name]: value,
        })
      );
    };

  /* =======================================================
     LOCAL IMAGE UPLOAD
     ======================================================= */

  const handleProfileImageChange =
    (event) => {
      const file =
        event.target.files?.[0];

      if (!file) {
        return;
      }

      if (
        !file.type.startsWith(
          "image/"
        )
      ) {
        alert(
          "Please select an image file."
        );

        return;
      }

      /*
        Keep localStorage size manageable.
      */

      if (
        file.size >
        2 * 1024 * 1024
      ) {
        alert(
          "Please choose an image smaller than 2 MB."
        );

        return;
      }

      const reader =
        new FileReader();

      reader.onload = () => {
        setProfileForm(
          (previous) => ({
            ...previous,

            profileImage:
              reader.result,
          })
        );
      };

      reader.readAsDataURL(
        file
      );
    };

  /* =======================================================
     SAVE PROFILE PERMANENTLY
     ======================================================= */

  const saveProfile = () => {
    const updatedProfile = {
      ...profileForm,

      fullName:
        profileForm.fullName.trim() ||
        "Customer",

      email:
        profileForm.email.trim(),

      phone:
        profileForm.phone.trim(),

      address:
        profileForm.address.trim(),
    };

    /*
      Permanent customer profile
    */

    localStorage.setItem(
      "centuriaCustomerProfile",
      JSON.stringify(
        updatedProfile
      )
    );

    /*
      Update current session too
    */

    const existingSession =
      readCustomerSession();

    const updatedSession = {
      ...existingSession,

      fullName:
        updatedProfile.fullName,

      name:
        updatedProfile.fullName,

      email:
        updatedProfile.email,

      phone:
        updatedProfile.phone,

      address:
        updatedProfile.address,

      profileImage:
        updatedProfile.profileImage,
    };

    if (
      localStorage.getItem(
        "centuriaUserSession"
      )
    ) {
      localStorage.setItem(
        "centuriaUserSession",
        JSON.stringify(
          updatedSession
        )
      );
    }

    if (
      sessionStorage.getItem(
        "centuriaUserSession"
      )
    ) {
      sessionStorage.setItem(
        "centuriaUserSession",
        JSON.stringify(
          updatedSession
        )
      );
    }

    setProfile(
      updatedProfile
    );

    setProfileForm(
      updatedProfile
    );

    setProfileEditMode(false);

    setProfileSaved(true);

    window.setTimeout(() => {
      setProfileSaved(false);
    }, 1800);
  };

  /* =======================================================
     LOGOUT
     ======================================================= */

  const logout = () => {
    /*
      Do NOT remove centuriaCustomerProfile.
      That keeps profile details/image for next login.
    */

    localStorage.removeItem(
      "centuriaUserSession"
    );

    sessionStorage.removeItem(
      "centuriaUserSession"
    );

    navigate(
      "/login",
      {
        replace: true,
      }
    );
  };

  /* =======================================================
     SPLASH
     ======================================================= */

  if (showSplash) {
    return (
      <CustomerWelcomeSplash
        customerName={
          customerName
        }
        onComplete={
          closeSplash
        }
      />
    );
  }

  const currentHero =
    heroSlides[heroIndex];

  return (
    <main className="new-customer-dashboard">

      {/* ===================================================
          TOP NAVIGATION
      =================================================== */}

      <header className="customer-top-header">

        <Link
          to="/"
          className="customer-header-logo"
        >
          <img
            src="/images/centuria-header-logo.png"
            alt="Centuria Lake Resort"
          />

          <div>
            <strong>
              Centuria
            </strong>

            <span>
              LAKE RESORT
            </span>
          </div>
        </Link>

        <nav className="customer-top-navigation">

          <Link
            to="/dashboard/customer"
            className="active"
          >
            <Home size={18} />

            Home
          </Link>

          <Link to="/packages">
            <Package size={18} />

            Packages
          </Link>

          <Link to="/offers">
            <Gift size={18} />

            Offers
          </Link>

          <Link to="/customer/bookings">
            <CalendarDays
              size={18}
            />

            My Bookings
          </Link>

          <Link to="/track-booking">
            <Tag size={18} />

            Tracking
          </Link>

          <Link to="/contact">
            <Phone size={18} />

            Contact Us
          </Link>

        </nav>

        <div className="customer-header-actions">

          <button
            type="button"
            className="header-notification"
          >
            <Bell size={20} />

            <span>3</span>
          </button>

          <button
            type="button"
            className="header-profile"
            onClick={
              openProfileModal
            }
          >

            {profile.profileImage ? (
              <img
                src={
                  profile.profileImage
                }
                alt={
                  customerName
                }
                className="header-profile-photo"
              />
            ) : (
              <div className="header-avatar">
                {firstLetter}
              </div>
            )}

            <div>
              <strong>
                {customerName}
              </strong>

              <span>
                View Profile
              </span>
            </div>

            <ChevronDown
              size={17}
            />

          </button>

        </div>

      </header>

      {/* ===================================================
          DASHBOARD LAYOUT
      =================================================== */}

      <div className="customer-page-layout">

        {/* =================================================
            MAIN LEFT SIDE
        ================================================= */}

        <section className="customer-page-main">

          {/* ===============================================
              HERO
          =============================================== */}

          <section
            className="customer-main-slider"
            onTouchStart={
              handleTouchStart
            }
            onTouchEnd={
              handleTouchEnd
            }
          >

            {heroSlides.map(
              (
                slide,
                index
              ) => (
                <div
                  key={
                    slide.id
                  }
                  className={
                    index ===
                    heroIndex
                      ? "customer-hero-slide active"
                      : "customer-hero-slide"
                  }
                  style={{
                    backgroundImage:
                      `url(${slide.image})`,
                  }}
                />
              )
            )}

            <div className="customer-slider-overlay" />

            <div className="customer-slider-content">

              <span>
                {
                  currentHero.smallTitle
                }
              </span>

              <h1>
                {
                  currentHero.titleType ===
                  "customer"
                    ? customerName
                    : currentHero.title
                }
              </h1>

              <div className="customer-slider-line" />

              <p>
                {
                  currentHero.description
                }
              </p>

              <Link
                to={
                  currentHero.link
                }
                className="customer-slider-button"
              >
                {
                  currentHero.button
                }

                <ArrowRight
                  size={18}
                />
              </Link>

            </div>

            <button
              type="button"
              className="customer-slider-arrow slider-left"
              onClick={
                previousHero
              }
            >
              <ChevronLeft
                size={25}
              />
            </button>

            <button
              type="button"
              className="customer-slider-arrow slider-right"
              onClick={
                nextHero
              }
            >
              <ChevronRight
                size={25}
              />
            </button>

            <div className="customer-slider-dots">

              {heroSlides.map(
                (
                  slide,
                  index
                ) => (
                  <button
                    key={
                      slide.id
                    }
                    type="button"
                    className={
                      index ===
                      heroIndex
                        ? "active"
                        : ""
                    }
                    onClick={() =>
                      setHeroIndex(
                        index
                      )
                    }
                  />
                )
              )}

            </div>

          </section>

          {/* ===============================================
              SERVICES
          =============================================== */}

          <section className="customer-quick-service-panel">

            <div className="customer-quick-service-grid">

              {customerServices.map(
                (
                  service
                ) => {
                  const Icon =
                    service.icon;

                  return (
                    <Link
                      to={
                        service.link
                      }
                      className="customer-quick-service"
                      key={
                        service.id
                      }
                    >

                      <div
                        className={`quick-service-icon ${service.className}`}
                      >
                        <Icon
                          size={34}
                        />
                      </div>

                      <h3>
                        {
                          service.title
                        }
                      </h3>

                      <p>
                        {
                          service.description
                        }
                      </p>

                    </Link>
                  );
                }
              )}

            </div>

          </section>

          {/* ===============================================
              OFFERS
          =============================================== */}

          <section className="customer-offer-grid">

            <article className="mini-offer food-mini-offer">

              <div>
                <span>
                  Delicious Food
                </span>

                <h3>
                  Special Offer
                </h3>

                <p>
                  Up to 20% OFF
                </p>

                <Link to="/foods">
                  Order Now
                </Link>
              </div>

              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=90"
                alt="Food"
              />

            </article>

            <article className="mini-offer room-mini-offer">

              <div>
                <span>
                  Luxury Room
                </span>

                <h3>
                  Weekend Sale
                </h3>

                <p>
                  Up to 30% OFF
                </p>

                <Link to="/rooms">
                  Book Now
                </Link>
              </div>

              <img
                src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=700&q=90"
                alt="Room"
              />

            </article>

            <article className="mini-offer tour-mini-offer">

              <div>
                <span>
                  Tour Packages
                </span>

                <h3>
                  Explore Nature
                </h3>

                <p>
                  Up to 25% OFF
                </p>

                <Link to="/tours">
                  Explore Now
                </Link>
              </div>

              <img
                src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=700&q=90"
                alt="Tour"
              />

            </article>

          </section>

          {/* ===============================================
              SAVED PACKAGES
          =============================================== */}

          <section className="customer-saved-area">

            <div className="saved-area-title">

              <div>
                <Heart
                  size={24}
                  fill="currentColor"
                />

                <h2>
                  Saved Packages
                </h2>
              </div>

              <Link to="/customer/wishlist">
                View All

                <ArrowRight
                  size={17}
                />
              </Link>

            </div>

            <div className="saved-card-grid">

              {savedPackages.map(
                (item) => (

                  <article
                    className="saved-customer-card"
                    key={
                      item.id
                    }
                  >

                    <div className="saved-card-image">

                      <img
                        src={
                          item.image
                        }
                        alt={
                          item.title
                        }
                      />

                      <span
                        className={`saved-type ${item.className}`}
                      >
                        {
                          item.type
                        }
                      </span>

                      <button
                        type="button"
                        className={
                          savedIds.includes(
                            item.id
                          )
                            ? "saved-heart active"
                            : "saved-heart"
                        }
                        onClick={() =>
                          toggleSaved(
                            item.id
                          )
                        }
                      >
                        <Heart
                          size={18}
                          fill={
                            savedIds.includes(
                              item.id
                            )
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>

                    </div>

                    <div className="saved-card-body">

                      <h3>
                        {
                          item.title
                        }
                      </h3>

                      <p>
                        {
                          item.subtitle
                        }
                      </p>

                      <div className="saved-card-footer">

                        <strong>
                          {
                            item.price
                          }
                        </strong>

                        <span>
                          <Star
                            size={14}
                            fill="currentColor"
                          />

                          {
                            item.rating
                          }
                        </span>

                      </div>

                    </div>

                  </article>

                )
              )}

            </div>

          </section>

        </section>

        {/* =================================================
            RIGHT PROFILE
        ================================================= */}

        <aside className="customer-right-panel">

          <div className="profile-gradient-border">

            <section className="professional-profile-card">

              <div className="profile-card-top">

                <span>
                  Customer Profile
                </span>

                <button
                  type="button"
                  className="profile-edit-small"
                  onClick={
                    openProfileModal
                  }
                >
                  <Pencil
                    size={13}
                  />

                  Edit
                </button>

              </div>

              <div className="profile-cover" />

              <div className="profile-avatar-area">

                {profile.profileImage ? (
                  <div className="professional-avatar photo-avatar">

                    <img
                      src={
                        profile.profileImage
                      }
                      alt={
                        customerName
                      }
                    />

                    <span>
                      <Camera
                        size={15}
                      />
                    </span>

                  </div>
                ) : (
                  <div className="professional-avatar">

                    {
                      firstLetter
                    }

                    <span>
                      <UserRound
                        size={16}
                      />
                    </span>

                  </div>
                )}

              </div>

              <div className="profile-customer-info">

                <h2>
                  {customerName}
                </h2>

                <p>
                  {customerEmail}
                </p>

                <div className="premium-member">
                  👑 Premium Member
                </div>

              </div>

              <div className="profile-stat-row">

                <div>
                  <strong>
                    04
                  </strong>

                  <span>
                    Bookings
                  </span>
                </div>

                <div>
                  <strong>
                    08
                  </strong>

                  <span>
                    Saved
                  </span>
                </div>

                <div>
                  <strong>
                    03
                  </strong>

                  <span>
                    Orders
                  </span>
                </div>

              </div>

              <button
                type="button"
                className="professional-view-profile"
                onClick={
                  openProfileModal
                }
              >
                View My Profile

                <ArrowRight
                  size={17}
                />
              </button>

              <div className="professional-quick-actions">

                <h3>
                  Quick Actions
                </h3>

                <Link to="/customer/bookings">
                  <CalendarDays
                    size={18}
                  />

                  <span>
                    My Bookings
                  </span>

                  <ChevronRight
                    size={16}
                  />
                </Link>

                <Link to="/customer/wishlist">
                  <Heart
                    size={18}
                  />

                  <span>
                    Saved Packages
                  </span>

                  <ChevronRight
                    size={16}
                  />
                </Link>

                <Link to="/customer/payment">
                  <CreditCard
                    size={18}
                  />

                  <span>
                    Payment Methods
                  </span>

                  <ChevronRight
                    size={16}
                  />
                </Link>

                <Link to="/customer/notifications">
                  <Bell
                    size={18}
                  />

                  <span>
                    Notifications
                  </span>

                  <ChevronRight
                    size={16}
                  />
                </Link>

                <Link to="/help">
                  <CircleHelp
                    size={18}
                  />

                  <span>
                    Support & Help
                  </span>

                  <ChevronRight
                    size={16}
                  />
                </Link>

                <button
                  type="button"
                  onClick={
                    logout
                  }
                >
                  <LogOut
                    size={18}
                  />

                  <span>
                    Logout
                  </span>

                  <ChevronRight
                    size={16}
                  />
                </button>

              </div>

            </section>

          </div>

          <section className="customer-news-card">

            <Gift size={58} />

            <h3>
              Stay Updated!
            </h3>

            <p>
              Get the latest
              offers, resort
              updates and exciting
              news.
            </p>

            <form
              onSubmit={
                (event) =>
                  event.preventDefault()
              }
            >
              <input
                type="email"
                placeholder="Enter your email"
              />

              <button
                type="submit"
              >
                Subscribe
              </button>
            </form>

          </section>

        </aside>

      </div>

      {/* ===================================================
          BENEFITS
      =================================================== */}

      <section className="customer-bottom-benefits">

        <div>
          <ShieldCheck
            size={29}
          />

          <span>
            <strong>
              Secure & Safe
            </strong>

            <small>
              100% secure payment
            </small>
          </span>
        </div>

        <div>
          <Headphones
            size={29}
          />

          <span>
            <strong>
              24/7 Support
            </strong>

            <small>
              We're here to help
            </small>
          </span>
        </div>

        <div>
          <Tag
            size={29}
          />

          <span>
            <strong>
              Best Price Guarantee
            </strong>

            <small>
              Get the best deals
            </small>
          </span>
        </div>

        <div>
          <CalendarDays
            size={29}
          />

          <span>
            <strong>
              Easy Booking
            </strong>

            <small>
              Quick & hassle free
            </small>
          </span>
        </div>

      </section>

      {/* ===================================================
          PROFILE POPUP WINDOW
      =================================================== */}

      {profileModalOpen && (

        <div
          className="profile-modal-backdrop"
          onMouseDown={
            closeProfileModal
          }
        >

          <section
            className="profile-modal-gradient-frame"
            onMouseDown={
              (event) =>
                event.stopPropagation()
            }
          >

            <div className="profile-modal">

              {/* HEADER */}

              <header className="profile-modal-header">

                <div>
                  <span>
                    CENTURIA ACCOUNT
                  </span>

                  <h2>
                    My Profile
                  </h2>
                </div>

                <button
                  type="button"
                  className="profile-modal-close"
                  onClick={
                    closeProfileModal
                  }
                >
                  <X size={22} />
                </button>

              </header>

              {/* PROFILE HERO */}

              <div className="profile-modal-hero">

                <div className="profile-modal-avatar-wrap">

                  {profileForm.profileImage ? (
                    <img
                      src={
                        profileForm.profileImage
                      }
                      alt="Customer"
                      className="profile-modal-avatar-image"
                    />
                  ) : (
                    <div className="profile-modal-avatar-letter">
                      {
                        profileForm.fullName
                          .charAt(0)
                          .toUpperCase()
                      }
                    </div>
                  )}

                  {profileEditMode && (

                    <button
                      type="button"
                      className="profile-camera-button"
                      onClick={() =>
                        profileImageInputRef.current?.click()
                      }
                    >
                      <Camera
                        size={18}
                      />
                    </button>

                  )}

                  <input
                    ref={
                      profileImageInputRef
                    }
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={
                      handleProfileImageChange
                    }
                  />

                </div>

                <div className="profile-modal-summary">

                  <h3>
                    {
                      profileForm.fullName
                    }
                  </h3>

                  <p>
                    {
                      profileForm.email
                    }
                  </p>

                  <span>
                    👑 Premium Member
                  </span>

                </div>

              </div>

              {/* SUCCESS */}

              {profileSaved && (

                <div className="profile-save-success">

                  <Check
                    size={18}
                  />

                  Profile updated successfully.

                </div>

              )}

              {/* DETAILS */}

              <div className="profile-modal-fields">

                <div className="profile-field-group">

                  <label>
                    Full Name
                  </label>

                  <div className="profile-field">

                    <UserRound
                      size={19}
                    />

                    <input
                      name="fullName"
                      value={
                        profileForm.fullName
                      }
                      onChange={
                        handleProfileInputChange
                      }
                      readOnly={
                        !profileEditMode
                      }
                    />

                  </div>

                </div>

                <div className="profile-field-group">

                  <label>
                    Email Address
                  </label>

                  <div className="profile-field">

                    <Mail
                      size={19}
                    />

                    <input
                      type="email"
                      name="email"
                      value={
                        profileForm.email
                      }
                      onChange={
                        handleProfileInputChange
                      }
                      readOnly={
                        !profileEditMode
                      }
                    />

                  </div>

                </div>

                <div className="profile-field-group">

                  <label>
                    Phone Number
                  </label>

                  <div className="profile-field">

                    <Phone
                      size={19}
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={
                        profileForm.phone
                      }
                      onChange={
                        handleProfileInputChange
                      }
                      readOnly={
                        !profileEditMode
                      }
                      placeholder={
                        profileEditMode
                          ? "+94 77 123 4567"
                          : "Not added"
                      }
                    />

                  </div>

                </div>

                <div className="profile-field-group">

                  <label>
                    Address
                  </label>

                  <div className="profile-field">

                    <MapPin
                      size={19}
                    />

                    <input
                      name="address"
                      value={
                        profileForm.address
                      }
                      onChange={
                        handleProfileInputChange
                      }
                      readOnly={
                        !profileEditMode
                      }
                      placeholder={
                        profileEditMode
                          ? "Enter your address"
                          : "Not added"
                      }
                    />

                  </div>

                </div>

              </div>

              {/* BUTTONS */}

              <div className="profile-modal-actions">

                {!profileEditMode ? (

                  <button
                    type="button"
                    className="profile-edit-button"
                    onClick={() =>
                      setProfileEditMode(
                        true
                      )
                    }
                  >
                    <Pencil
                      size={18}
                    />

                    Edit Profile
                  </button>

                ) : (

                  <>
                    <button
                      type="button"
                      className="profile-cancel-button"
                      onClick={() => {
                        setProfileForm(
                          profile
                        );

                        setProfileEditMode(
                          false
                        );
                      }}
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      className="profile-save-button"
                      onClick={
                        saveProfile
                      }
                    >
                      <Save
                        size={18}
                      />

                      Save Changes
                    </button>
                  </>

                )}

              </div>

              {/* LOGOUT */}

              <button
                type="button"
                className="profile-popup-logout"
                onClick={
                  logout
                }
              >
                <LogOut
                  size={18}
                />

                Logout from Account
              </button>

            </div>

          </section>

        </div>

      )}

    </main>
  );
}

export default CustomerDashboard;