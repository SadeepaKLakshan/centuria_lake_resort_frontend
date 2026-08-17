import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Camera,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Send,
} from "lucide-react";

import "./Footer.css";

function Footer() {
  const appDownloadUrl = "https://centurialakeresort.lk/app";

  const encodedAppUrl = encodeURIComponent(appDownloadUrl);

  return (
    <footer className="site-footer">
      <div className="footer-top-border" />

      <div className="footer-main">
        <div className="footer-container">
          {/* Hotel information */}

          <div className="footer-column footer-brand-column">
            <Link to="/" className="footer-brand">
              <div className="footer-brand-logo">
                <span>C</span>
              </div>

              <div className="footer-brand-text">
                <strong>CENTURIA</strong>
                <span>Lake Resort Udawalawe</span>
              </div>
            </Link>

            <p className="footer-description">
              Experience luxury accommodation, delicious dining and
              unforgettable wildlife adventures in the heart of Udawalawe.
            </p>

            <div className="footer-social-links">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Centuria Facebook"
              >
                <Globe2 size={18} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Centuria Instagram"
              >
                <Camera size={18} />
              </a>

              <a
                href="https://wa.me/94761234567"
                target="_blank"
                rel="noreferrer"
                aria-label="Centuria WhatsApp"
              >
                <MessageCircle size={18} />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Centuria YouTube"
              >
                <Play size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}

          <div className="footer-column">
            <h3>Quick Links</h3>

            <nav className="footer-link-list">
              <Link to="/">Home</Link>
              <Link to="/rooms">Rooms</Link>
              <Link to="/foods">Food &amp; Dining</Link>
              <Link to="/tours">Tours &amp; Activities</Link>
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact Us</Link>
            </nav>
          </div>

          {/* Services */}

          <div className="footer-column">
            <h3>Our Services</h3>

            <nav className="footer-link-list">
              <Link to="/rooms">Room Booking</Link>
              <Link to="/foods">Food Ordering</Link>
              <Link to="/tours">Safari Tours</Link>
              <Link to="/packages">Day-Out Packages</Link>
              <Link to="/offers">Special Offers</Link>
              <Link to="/track-booking">Track Booking</Link>
            </nav>
          </div>

          {/* Contact, newsletter and app download */}

          <div className="footer-column footer-contact-column">
            <h3>Contact Us</h3>

            <div className="footer-contact-list">
              <a
                href="https://maps.google.com/?q=Udawalawe,Sri+Lanka"
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={19} />
                <span>Udawalawe, Sri Lanka</span>
              </a>

              <a href="tel:+94761234567">
                <Phone size={19} />
                <span>+94 76 123 4567</span>
              </a>

              <a href="mailto:info@centurialakeresort.lk">
                <Mail size={19} />
                <span>info@centurialakeresort.lk</span>
              </a>
            </div>

            <div className="footer-newsletter">
              <h3>Newsletter</h3>

              <form
                className="newsletter-form"
                onSubmit={(event) => event.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  aria-label="Newsletter email"
                  required
                />

                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                >
                  <Send size={20} />
                </button>
              </form>
            </div>

            {/* Mobile app download area */}

            <div className="footer-mobile-app">
              <div className="footer-app-heading">
                <div className="footer-app-icon">
                  <span>📱</span>
                </div>

                <div>
                  <span className="footer-app-small-title">
                    Mobile Experience
                  </span>

                  <h3>Try Our Centuria App</h3>
                </div>
              </div>

              <p className="footer-app-description">
                Download our mobile app for room booking, food ordering,
                safari packages and exclusive resort offers.
              </p>

              <div className="footer-app-download-content">
                <div className="footer-store-buttons">
                  {/* Google Play */}

                  <a
                    href={appDownloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-store-button google-play-button"
                    aria-label="Download Centuria app from Google Play"
                  >
                    <span className="store-logo google-play-logo">
                      ▶
                    </span>

                    <span className="store-button-text">
                      <small>GET IT ON</small>
                      <strong>Google Play</strong>
                    </span>

                    <ArrowUpRight size={15} />
                  </a>

                  {/* Apple App Store */}

                  <a
                    href={appDownloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-store-button app-store-button"
                    aria-label="Download Centuria app from Apple App Store"
                  >
                    <span className="store-logo apple-logo">
                      ●
                    </span>

                    <span className="store-button-text">
                      <small>Download on the</small>
                      <strong>App Store</strong>
                    </span>

                    <ArrowUpRight size={15} />
                  </a>

                  {/* Huawei AppGallery */}

                  <a
                    href={appDownloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-store-button app-gallery-button"
                    aria-label="Download Centuria app from Huawei AppGallery"
                  >
                    <span className="store-logo huawei-logo">
                      ✦
                    </span>

                    <span className="store-button-text">
                      <small>EXPLORE IT ON</small>
                      <strong>AppGallery</strong>
                    </span>

                    <ArrowUpRight size={15} />
                  </a>
                </div>

                <div className="footer-qr-area">
                  <div className="footer-qr-wrapper">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodedAppUrl}`}
                      alt="Scan QR code to download the Centuria mobile app"
                      className="footer-app-qr"
                    />

                    <span className="footer-qr-logo">C</span>
                  </div>

                  <strong>Scan to Download</strong>

                  <span>
                    Available for Android, iOS and Huawei
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer benefits */}

      <div className="footer-benefits">
        <div className="footer-benefits-container">
          <div className="footer-benefit-item">
            <strong>Best Price</strong>
            <span>Guaranteed hotel rates</span>
          </div>

          <div className="footer-benefit-item">
            <strong>Secure Booking</strong>
            <span>Protected customer details</span>
          </div>

          <div className="footer-benefit-item">
            <strong>24/7 Support</strong>
            <span>Assistance whenever needed</span>
          </div>

          <div className="footer-benefit-item">
            <strong>Easy Tracking</strong>
            <span>View order and booking status</span>
          </div>
        </div>
      </div>

      {/* Copyright */}

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>
            © 2026 Centuria Lake Resort Udawalawe. All rights reserved.
          </p>

          <div className="footer-legal-links">
            <Link to="/privacy-policy">
              Privacy Policy
            </Link>

            <Link to="/terms-and-conditions">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;