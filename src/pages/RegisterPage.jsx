import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Check,
  Eye,
  EyeOff,
  Home,
  KeyRound,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";

import "./RegisterPage.css";

const roles = [
  {
    id: "customer",
    name: "Customer",
    description: "Book rooms, order foods and reserve tour packages.",
    icon: UserRound,
    colorClass: "register-role-customer",
  },
  {
    id: "admin",
    name: "Administrator",
    description: "Manage users, bookings, orders and system reports.",
    icon: ShieldCheck,
    colorClass: "register-role-admin",
  },
  {
    id: "manager",
    name: "Manager",
    description: "Monitor hotel operations, services and staff activity.",
    icon: BriefcaseBusiness,
    colorClass: "register-role-manager",
  },
  {
    id: "staff",
    name: "Staff",
    description: "Manage daily services and customer requests.",
    icon: UsersRound,
    colorClass: "register-role-staff",
  },
];

const roleKeywords = {
  admin: "Admin123",
  manager: "Manager123",
  staff: "Staff123",
};

function RegisterPage() {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState("customer");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    nic: "",
    address: "",
    password: "",
    confirmPassword: "",
    specialKeyword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const [showKeyword, setShowKeyword] = useState(false);

  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const requiresKeyword = selectedRole !== "customer";

  const selectedRoleName = useMemo(() => {
    return (
      roles.find((role) => role.id === selectedRole)?.name ||
      "Customer"
    );
  }, [selectedRole]);

  const passwordStrength = useMemo(() => {
    const password = formData.password;

    let score = 0;

    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (!password) {
      return {
        level: 0,
        text: "Enter a password",
        className: "",
      };
    }

    if (score <= 2) {
      return {
        level: 1,
        text: "Weak password",
        className: "weak",
      };
    }

    if (score <= 4) {
      return {
        level: 2,
        text: "Medium password",
        className: "medium",
      };
    }

    return {
      level: 3,
      text: "Strong password",
      className: "strong",
    };
  }, [formData.password]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setFormError("");
    setSuccessMessage("");
  };

  const handleRoleChange = (roleId) => {
    setSelectedRole(roleId);

    setFormData((previousData) => ({
      ...previousData,
      specialKeyword: "",
    }));

    setFormError("");
    setSuccessMessage("");
  };

  const validateForm = () => {
    const {
      fullName,
      email,
      phone,
      nic,
      address,
      password,
      confirmPassword,
      specialKeyword,
    } = formData;

    if (!fullName.trim()) {
      return "Please enter your full name.";
    }

    if (fullName.trim().length < 3) {
      return "Full name must contain at least 3 characters.";
    }

    if (!email.trim()) {
      return "Please enter your email address.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please enter a valid email address.";
    }

    if (!phone.trim()) {
      return "Please enter your phone number.";
    }

    if (!/^[0-9+\-\s]{9,15}$/.test(phone.trim())) {
      return "Please enter a valid phone number.";
    }

    if (!nic.trim()) {
      return "Please enter your NIC number.";
    }

    if (!address.trim()) {
      return "Please enter your address.";
    }

    if (!password) {
      return "Please enter a password.";
    }

    if (password.length < 6) {
      return "Password must contain at least 6 characters.";
    }

    if (!confirmPassword) {
      return "Please confirm your password.";
    }

    if (password !== confirmPassword) {
      return "Passwords do not match.";
    }

    if (requiresKeyword) {
      const correctKeyword = roleKeywords[selectedRole];

      if (!specialKeyword.trim()) {
        return `Please enter the ${selectedRoleName} registration keyword.`;
      }

      if (specialKeyword.trim() !== correctKeyword) {
        return `Invalid ${selectedRoleName} registration keyword.`;
      }
    }

    if (!acceptedTerms) {
      return "Please accept the Terms and Conditions.";
    }

    return "";
  };

  const handleRegister = (event) => {
    event.preventDefault();

    const validationMessage = validateForm();

    if (validationMessage) {
      setFormError(validationMessage);
      return;
    }

    setFormError("");
    setSuccessMessage("");
    setIsSubmitting(true);

    const newUser = {
      id: Date.now(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      nic: formData.nic.trim(),
      address: formData.address.trim(),
      role: selectedRole,
      createdAt: new Date().toISOString(),
    };

    const storedUsers = JSON.parse(
      localStorage.getItem("centuriaRegisteredUsers") || "[]"
    );

    const emailAlreadyExists = storedUsers.some(
      (user) => user.email === newUser.email
    );

    if (emailAlreadyExists) {
      setIsSubmitting(false);
      setFormError(
        "An account with this email address already exists."
      );
      return;
    }

    const userForStorage = {
      ...newUser,
      password: formData.password,
    };

    window.setTimeout(() => {
      localStorage.setItem(
        "centuriaRegisteredUsers",
        JSON.stringify([...storedUsers, userForStorage])
      );

      setIsSubmitting(false);
      setSuccessMessage(
        `${selectedRoleName} account created successfully. Redirecting to login...`
      );

      window.setTimeout(() => {
        navigate("/login", {
          replace: true,
        });
      }, 1400);
    }, 700);
  };

  return (
    <main className="register-page">
      <div className="register-background-shape register-shape-one" />
      <div className="register-background-shape register-shape-two" />
      <div className="register-background-shape register-shape-three" />

      <section className="register-layout">
        <aside className="register-promo-panel">
          <Link to="/" className="register-brand">
            <div className="register-brand-logo">
              <img
                src="/images/centuria-header-logo.png"
                alt="Centuria Lake Resort logo"
              />
            </div>

            <div>
              <strong>CENTURIA</strong>
              <span>Lake Resort Udawalawe</span>
            </div>
          </Link>

          <div className="register-promo-content">
            <span className="register-small-title">
              Join our experience
            </span>

            <h1>
              Create Your <strong>Centuria</strong> Account
            </h1>

            <p>
              Register to book luxury rooms, order delicious
              meals, reserve safari tours and manage your stay.
            </p>

            <div className="register-promo-features">
              <div>
                <Building2 size={22} />
                <span>Fast online reservations</span>
              </div>

              <div>
                <Home size={22} />
                <span>Luxury accommodation access</span>
              </div>

              <div>
                <ShieldCheck size={22} />
                <span>Secure account information</span>
              </div>
            </div>
          </div>

          <div className="register-promo-footer">
            <span>Centuria Lake Resort</span>
            <span>Udawalawe, Sri Lanka</span>
          </div>
        </aside>

        <section className="register-form-panel">
          <div className="register-form-wrapper">
            <div className="register-mobile-brand">
              <img
                src="/images/centuria-header-logo.png"
                alt="Centuria Lake Resort"
              />

              <div>
                <strong>CENTURIA</strong>
                <span>Lake Resort Udawalawe</span>
              </div>
            </div>

            <header className="register-form-header">
              <span>New account registration</span>

              <h2>Create Your Account</h2>

              <p>
                Select your role and complete the registration
                form below.
              </p>
            </header>

            <div className="register-role-grid">
              {roles.map((role) => {
                const RoleIcon = role.icon;

                return (
                  <button
                    type="button"
                    key={role.id}
                    className={
                      selectedRole === role.id
                        ? `register-role-card ${role.colorClass} active`
                        : `register-role-card ${role.colorClass}`
                    }
                    onClick={() => handleRoleChange(role.id)}
                  >
                    <span className="register-role-icon">
                      <RoleIcon size={21} />
                    </span>

                    <span className="register-role-content">
                      <strong>{role.name}</strong>
                      <small>{role.description}</small>
                    </span>
                  </button>
                );
              })}
            </div>

            {requiresKeyword && (
              <div className="register-keyword-notice">
                <KeyRound size={19} />

                <span>
                  A special registration keyword is required for
                  the {selectedRoleName} role.
                </span>
              </div>
            )}

            <form
              className="register-form"
              onSubmit={handleRegister}
              noValidate
            >
              <div className="register-form-grid">
                <div className="register-input-group register-full-width">
                  <label htmlFor="register-full-name">
                    Full Name
                  </label>

                  <div className="register-input-wrapper">
                    <UserRound size={19} />

                    <input
                      id="register-full-name"
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      autoComplete="name"
                    />
                  </div>
                </div>

                <div className="register-input-group">
                  <label htmlFor="register-email">
                    Email Address
                  </label>

                  <div className="register-input-wrapper">
                    <Mail size={19} />

                    <input
                      id="register-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="register-input-group">
                  <label htmlFor="register-phone">
                    Phone Number
                  </label>

                  <div className="register-input-wrapper">
                    <Phone size={19} />

                    <input
                      id="register-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+94 76 123 4567"
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="register-input-group">
                  <label htmlFor="register-nic">
                    NIC Number
                  </label>

                  <div className="register-input-wrapper">
                    <ShieldCheck size={19} />

                    <input
                      id="register-nic"
                      type="text"
                      name="nic"
                      value={formData.nic}
                      onChange={handleInputChange}
                      placeholder="Enter your NIC"
                    />
                  </div>
                </div>

                <div className="register-input-group">
                  <label htmlFor="register-address">
                    Address
                  </label>

                  <div className="register-input-wrapper">
                    <MapPin size={19} />

                    <input
                      id="register-address"
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Enter your address"
                      autoComplete="street-address"
                    />
                  </div>
                </div>

                <div className="register-input-group">
                  <label htmlFor="register-password">
                    Password
                  </label>

                  <div className="register-input-wrapper">
                    <LockKeyhole size={19} />

                    <input
                      id="register-password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Create a password"
                      autoComplete="new-password"
                    />

                    <button
                      type="button"
                      className="register-password-toggle"
                      onClick={() =>
                        setShowPassword((previous) => !previous)
                      }
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  <div
                    className={`register-password-strength ${passwordStrength.className}`}
                  >
                    <div className="register-strength-bars">
                      <span
                        className={
                          passwordStrength.level >= 1
                            ? "active"
                            : ""
                        }
                      />
                      <span
                        className={
                          passwordStrength.level >= 2
                            ? "active"
                            : ""
                        }
                      />
                      <span
                        className={
                          passwordStrength.level >= 3
                            ? "active"
                            : ""
                        }
                      />
                    </div>

                    <small>{passwordStrength.text}</small>
                  </div>
                </div>

                <div className="register-input-group">
                  <label htmlFor="register-confirm-password">
                    Confirm Password
                  </label>

                  <div className="register-input-wrapper">
                    <LockKeyhole size={19} />

                    <input
                      id="register-confirm-password"
                      type={
                        showConfirmPassword ? "text" : "password"
                      }
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Confirm your password"
                      autoComplete="new-password"
                    />

                    <button
                      type="button"
                      className="register-password-toggle"
                      onClick={() =>
                        setShowConfirmPassword(
                          (previous) => !previous
                        )
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {requiresKeyword && (
                  <div className="register-input-group register-full-width">
                    <label htmlFor="register-special-keyword">
                      {selectedRoleName} Registration Keyword
                    </label>

                    <div className="register-input-wrapper">
                      <KeyRound size={19} />

                      <input
                        id="register-special-keyword"
                        type={showKeyword ? "text" : "password"}
                        name="specialKeyword"
                        value={formData.specialKeyword}
                        onChange={handleInputChange}
                        placeholder={`Enter the ${selectedRoleName} keyword`}
                        autoComplete="off"
                      />

                      <button
                        type="button"
                        className="register-password-toggle"
                        onClick={() =>
                          setShowKeyword((previous) => !previous)
                        }
                        aria-label={
                          showKeyword
                            ? "Hide keyword"
                            : "Show keyword"
                        }
                      >
                        {showKeyword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <label className="register-terms-option">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(event) => {
                    setAcceptedTerms(event.target.checked);
                    setFormError("");
                  }}
                />

                <span className="register-checkbox-custom">
                  <Check size={13} />
                </span>

                <span>
                  I agree to the{" "}
                  <Link to="/terms-and-conditions">
                    Terms and Conditions
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy-policy">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              {formError && (
                <div className="register-error-message">
                  {formError}
                </div>
              )}

              {successMessage && (
                <div className="register-success-message">
                  <Check size={19} />
                  <span>{successMessage}</span>
                </div>
              )}

              <button
                type="submit"
                className="register-submit-button"
                disabled={isSubmitting}
              >
                <span>
                  {isSubmitting
                    ? "Creating Account..."
                    : `Register as ${selectedRoleName}`}
                </span>

                {!isSubmitting && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="register-divider">
              <span>Already have an account?</span>
            </div>

            <Link
              to="/login"
              className="register-login-button"
            >
              Login to Existing Account
              <ArrowRight size={18} />
            </Link>

            <Link to="/" className="register-back-home">
              Return to Home Page
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}

export default RegisterPage;