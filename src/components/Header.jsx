import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";

import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-top-bar">
        <div className="header-top-container">
          <div className="header-contact-list">
            <a
              href="mailto:info@centurialakeresort.lk"
              className="header-contact-item"
            >
              <Mail size={14} />
              <span>info@centurialakeresort.lk</span>
            </a>

            <a
              href="tel:+94761234567"
              className="header-contact-item"
            >
              <Phone size={14} />
              <span>+94 76 123 4567</span>
            </a>
          </div>

          <div className="header-top-links">
            <Link to="/help" onClick={closeMenu}>
              Help Center
            </Link>

            <Link to="/track-booking" onClick={closeMenu}>
              Track Booking
            </Link>
          </div>
        </div>
      </div>

      <nav className="main-navbar">
        <div className="navbar-container">
          <Link
            to="/"
            className="navbar-brand"
            onClick={closeMenu}
          >
            <div className="navbar-logo-wrapper">
              <img
                src="/images/centuria-header-logo.png"
                alt="Centuria Lake Resort Udawalawe"
                className="navbar-logo"
              />
            </div>

            <div className="navbar-brand-text">
              <strong>CENTURIA</strong>
              <span>Lake Resort Udawalawe</span>
            </div>
          </Link>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => {
              setMenuOpen((previous) => !previous);
            }}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={27} />
            ) : (
              <Menu size={27} />
            )}
          </button>

          <div
            className={
              menuOpen
                ? "navbar-navigation navbar-navigation-open"
                : "navbar-navigation"
            }
          >
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? "navbar-link active"
                  : "navbar-link"
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/rooms"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? "navbar-link active"
                  : "navbar-link"
              }
            >
              Rooms
            </NavLink>

            <NavLink
              to="/foods"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? "navbar-link active"
                  : "navbar-link"
              }
            >
              Food &amp; Dining
            </NavLink>

            <NavLink
              to="/tours"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? "navbar-link active"
                  : "navbar-link"
              }
            >
              Tours &amp; Activities
            </NavLink>

            <NavLink
              to="/about"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? "navbar-link active"
                  : "navbar-link"
              }
            >
              About Us
            </NavLink>

            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? "navbar-link active"
                  : "navbar-link"
              }
            >
              Contact
            </NavLink>
          </div>

          {/* This button always opens the login page */}
          <Link
            to="/login"
            className="header-login-button"
            onClick={closeMenu}
          >
            Login / Register
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;