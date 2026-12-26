import { useState } from "react";
import Navbar from "../Components/Navbar";
import "../Styles/SignUp.css";

const perks = [
  "Saved destinations and customized itineraries",
  "Faster package inquiries and trip updates",
  "Priority support before and during your journey",
];

function SignUp() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (formData.phone.trim() && formData.phone.trim().length < 10) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "Please accept the Terms & Conditions.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      agreeTerms: false,
    });
    setErrors({});
    setSubmitted(false);
    setShowPassword(false);
    setShowConfirm(false);
  };

  return (
    <div className="signup-page">
      <Navbar />

      <main className="signup-main">
        <div className="signup-container">
          <div className="signup-info">
            <span className="signup-eyebrow">Join TravelGo</span>
            <h1 className="signup-title">
              Begin Your Next Extraordinary Journey
            </h1>
            <p className="signup-subtitle">
              Create your TravelGo account to save curated destinations, manage
              booking requests, and plan unforgettable trips tailored around
              you.
            </p>

            <ul className="signup-perks">
              {perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
          </div>

          <div className="signup-card">
            {submitted ? (
              <div className="signup-success">
                <div className="signup-success-icon" aria-hidden="true">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h2>Account Created</h2>
                <p>
                  Welcome to TravelGo, <strong>{formData.fullName}</strong>.
                  Your account for <strong>{formData.email}</strong> has been
                  created successfully.
                </p>
                <div className="signup-success-actions">
                  <a href="/" className="signup-btn-primary">
                    Explore Destinations
                  </a>
                  <button
                    type="button"
                    className="signup-btn-secondary"
                    onClick={handleReset}
                  >
                    Create Another Account
                  </button>
                </div>
              </div>
            ) : (
              <form className="signup-form" onSubmit={handleSubmit} noValidate>
                <h2 className="signup-form-title">Create Account</h2>
                <p className="signup-form-subtitle">
                  Fill in your details below to get started.
                </p>

                <div className="signup-field">
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="e.g. Hammad Ahmed"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={errors.fullName ? "has-error" : ""}
                    autoComplete="name"
                  />
                  {errors.fullName && (
                    <span className="signup-error">{errors.fullName}</span>
                  )}
                </div>

                <div className="signup-field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? "has-error" : ""}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <span className="signup-error">{errors.email}</span>
                  )}
                </div>

                <div className="signup-field">
                  <label htmlFor="phone">
                    Phone Number{" "}
                    <span className="optional-label">(Optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+92 300 1234567"
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? "has-error" : ""}
                    autoComplete="tel"
                  />
                  {errors.phone && (
                    <span className="signup-error">{errors.phone}</span>
                  )}
                </div>

                <div className="signup-field">
                  <label htmlFor="password">Password</label>
                  <div className="password-wrap">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="At least 6 characters"
                      value={formData.password}
                      onChange={handleChange}
                      className={errors.password ? "has-error" : ""}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="toggle-password"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  {errors.password && (
                    <span className="signup-error">{errors.password}</span>
                  )}
                </div>

                <div className="signup-field">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <div className="password-wrap">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      placeholder="Re-enter your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={errors.confirmPassword ? "has-error" : ""}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="toggle-password"
                      onClick={() => setShowConfirm((prev) => !prev)}
                      aria-label={
                        showConfirm
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                    >
                      {showConfirm ? "Hide" : "Show"}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <span className="signup-error">
                      {errors.confirmPassword}
                    </span>
                  )}
                </div>

                <div className="signup-checkbox-wrap">
                  <label className="signup-checkbox-label">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                    />
                    <span>I agree to the TravelGo Terms & Conditions.</span>
                  </label>
                  {errors.agreeTerms && (
                    <span className="signup-error">{errors.agreeTerms}</span>
                  )}
                </div>

                <button type="submit" className="signup-btn-primary full-width">
                  Sign Up
                </button>

                <p className="signup-footer-note">
                  Have questions before joining?{" "}
                  <a href="/contact">Contact us</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default SignUp;
