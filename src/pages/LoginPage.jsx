import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BedDouble,
  BriefcaseBusiness,
  Building2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";

import "./LoginPage.css";

const roles = [
  {
    id: "customer",
    name: "Customer",
    description:
      "Book rooms, order food and reserve tours.",
    icon: UserRound,
    colorClass: "login-role-customer",
  },
  {
    id: "admin",
    name: "Administrator",
    description:
      "Manage bookings, users, orders and reports.",
    icon: ShieldCheck,
    colorClass: "login-role-admin",
  },
  {
    id: "manager",
    name: "Manager",
    description:
      "Monitor hotel operations and staff activity.",
    icon: BriefcaseBusiness,
    colorClass: "login-role-manager",
  },
  {
    id: "staff",
    name: "Staff",
    description:
      "Manage daily hotel services and customer requests.",
    icon: UsersRound,
    colorClass: "login-role-staff",
  },
];

function LoginPage() {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] =
    useState("customer");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [rememberMe, setRememberMe] =
    useState(true);

  const [showPassword, setShowPassword] =
    useState(false);

  const [formError, setFormError] =
    useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const validateForm = () => {
    if (!email.trim()) {
      return "Please enter your email address.";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email.trim()
      )
    ) {
      return "Please enter a valid email address.";
    }

    if (!password.trim()) {
      return "Please enter your password.";
    }

    if (password.length < 6) {
      return "Password must contain at least 6 characters.";
    }

    return "";
  };

  const findRegisteredUser = () => {
    try {
      const users = JSON.parse(
        localStorage.getItem(
          "centuriaRegisteredUsers"
        ) || "[]"
      );

      return users.find(
        (user) =>
          user.email?.toLowerCase() ===
            email.trim().toLowerCase() &&
          user.password === password &&
          user.role === selectedRole
      );
    } catch {
      return null;
    }
  };

  const handleLogin = (event) => {
    event.preventDefault();

    const validationMessage = validateForm();

    if (validationMessage) {
      setFormError(validationMessage);
      return;
    }

    setFormError("");
    setIsSubmitting(true);

    /*
      Temporary project login:

      A registered user is used when one exists.
      For testing, an unregistered email is also accepted.
      Remove the temporary fallback after connecting PHP/MySQL.
    */

    const registeredUser = findRegisteredUser();

    const userSession = {
      id: registeredUser?.id || Date.now(),

      fullName:
        registeredUser?.fullName ||
        email.trim().split("@")[0],

      email: email.trim().toLowerCase(),

      phone: registeredUser?.phone || "",
      nic: registeredUser?.nic || "",
      address: registeredUser?.address || "",

      role: selectedRole,
      isLoggedIn: true,
      loginTime: new Date().toISOString(),
    };

    window.setTimeout(() => {
      /*
        Remove an old session before saving the
        newly selected account.
      */

      localStorage.removeItem(
        "centuriaUserSession"
      );

      sessionStorage.removeItem(
        "centuriaUserSession"
      );

      if (rememberMe) {
        localStorage.setItem(
          "centuriaUserSession",
          JSON.stringify(userSession)
        );
      } else {
        sessionStorage.setItem(
          "centuriaUserSession",
          JSON.stringify(userSession)
        );
      }

      setIsSubmitting(false);

      navigate(
        `/dashboard/${selectedRole}`,
        {
          replace: true,
        }
      );
    }, 700);
  };

  return (
    <main className="login-page">
      <div className="login-background-shape login-shape-one" />
      <div className="login-background-shape login-shape-two" />
      <div className="login-background-shape login-shape-three" />

      <section className="login-layout">
        <aside className="login-promo-panel">
          <Link to="/" className="login-brand">
            <div className="login-brand-logo">
              <img
                src="/images/centuria-header-logo.png"
                alt="Centuria Lake Resort"
              />
            </div>

            <div>
              <strong>CENTURIA</strong>
              <span>
                Lake Resort Udawalawe
              </span>
            </div>
          </Link>

          <div className="login-promo-content">
            <span className="login-small-title">
              Welcome back
            </span>

            <h1>
              Your Luxury Stay Begins with{" "}
              <strong>Centuria</strong>
            </h1>

            <p>
              Sign in to book rooms, order
              delicious meals, reserve safari
              tours and manage your hotel
              experience.
            </p>

            <div className="login-promo-features">
              <div>
                <BedDouble size={22} />
                <span>
                  Luxury rooms and suites
                </span>
              </div>

              <div>
                <Building2 size={22} />
                <span>
                  Fast and secure reservations
                </span>
              </div>

              <div>
                <ShieldCheck size={22} />
                <span>
                  Protected customer information
                </span>
              </div>
            </div>
          </div>

          <div className="login-promo-footer">
            <span>
              Centuria Lake Resort
            </span>

            <span>
              Udawalawe, Sri Lanka
            </span>
          </div>
        </aside>

        <section className="login-form-panel">
          <div className="login-form-wrapper">
            <div className="login-mobile-brand">
              <img
                src="/images/centuria-header-logo.png"
                alt="Centuria Lake Resort"
              />

              <div>
                <strong>CENTURIA</strong>
                <span>
                  Lake Resort Udawalawe
                </span>
              </div>
            </div>

            <header className="login-form-header">
              <span>
                Secure account access
              </span>

              <h2>
                Login to Your Account
              </h2>

              <p>
                Select your role and enter your
                account details.
              </p>
            </header>

            <div className="login-role-grid">
              {roles.map((role) => {
                const RoleIcon = role.icon;

                return (
                  <button
                    key={role.id}
                    type="button"
                    className={
                      selectedRole === role.id
                        ? `login-role-card ${role.colorClass} active`
                        : `login-role-card ${role.colorClass}`
                    }
                    onClick={() => {
                      setSelectedRole(role.id);
                      setFormError("");
                    }}
                  >
                    <span className="login-role-icon">
                      <RoleIcon size={21} />
                    </span>

                    <span className="login-role-content">
                      <strong>
                        {role.name}
                      </strong>

                      <small>
                        {role.description}
                      </small>
                    </span>
                  </button>
                );
              })}
            </div>

            <form
              className="login-form"
              onSubmit={handleLogin}
              noValidate
            >
              <div className="login-input-group">
                <label htmlFor="login-email">
                  Email Address
                </label>

                <div className="login-input-wrapper">
                  <Mail size={20} />

                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(
                        event.target.value
                      );

                      setFormError("");
                    }}
                    placeholder="Enter your email"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="login-input-group">
                <label htmlFor="login-password">
                  Password
                </label>

                <div className="login-input-wrapper">
                  <LockKeyhole size={20} />

                  <input
                    id="login-password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={password}
                    onChange={(event) => {
                      setPassword(
                        event.target.value
                      );

                      setFormError("");
                    }}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => {
                      setShowPassword(
                        (previous) =>
                          !previous
                      );
                    }}
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              <div className="login-form-options">
                <label className="login-remember-option">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => {
                      setRememberMe(
                        event.target.checked
                      );
                    }}
                  />

                  <span className="login-checkbox-custom" />

                  <span>Remember me</span>
                </label>

                <Link to="/forgot-password">
                  Forgot Password?
                </Link>
              </div>

              {formError && (
                <div className="login-error-message">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                className="login-submit-button"
                disabled={isSubmitting}
              >
                <span>
                  {isSubmitting
                    ? "Signing In..."
                    : `Login as ${
                        roles.find(
                          (role) =>
                            role.id ===
                            selectedRole
                        )?.name
                      }`}
                </span>

                {!isSubmitting && (
                  <ArrowRight size={19} />
                )}
              </button>
            </form>

            <div className="login-divider">
              <span>
                New to Centuria?
              </span>
            </div>

            <p className="login-register-message">
              Create an account to access room
              bookings, food ordering and tour
              reservations.
            </p>

            <Link
              to="/register"
              className="login-register-button"
            >
              Create New Account
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/"
              className="login-back-home"
            >
              Return to Home Page
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}

export default LoginPage;