import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Navbar from "../Components/Navbar";
import "../Styles/Contact.css";

const contactDetails = [
  {
    icon: Mail,
    label: "Email Us",
    value: "info@travelgo.com",
    href: "mailto:info@travelgo.com",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+92 300 1234567",
    href: "tel:+923001234567",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Karachi, Pakistan",
    href: null,
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon - Sat, 9:00 AM - 7:00 PM PKT",
    href: null,
  },
];

const destinationOptions = [
  "Switzerland",
  "Maldives",
  "Dubai",
  "Turkey",
  "Japan",
  "Other Destination",
];

const faqs = [
  {
    question: "How far in advance should I book my trip?",
    answer:
      "For peak seasons and international routes, we recommend contacting us 4 to 6 weeks ahead to secure the best stays and flights.",
  },
  {
    question: "Can I customize an existing travel package?",
    answer:
      "Yes. Every itinerary can be tailored for trip duration, hotel category, transport preferences, and guided experiences.",
  },
  {
    question: "How soon does your team reply to inquiries?",
    answer:
      "Most inquiries receive a response within one business day, and urgent booking requests are prioritized promptly.",
  },
  {
    question: "Do you arrange family and group tours?",
    answer:
      "Yes. Share your group size, destination, and preferred month in the form above and we will prepare a custom plan.",
  },
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  destination: "",
  subject: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = "Please select a subject.";
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message =
        "Please enter at least 10 characters about your trip.";
    }
    return nextErrors;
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
    setFormData(initialForm);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="contact-page">
        <Navbar />

        <main>
          <section className="contact-section contact-hero">
            <motion.div
              className="contact-hero__content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <span className="contact-label">Get In Touch</span>
              <h1>Plan Your Next Journey With Us</h1>
              <p>
                Have a destination in mind, want to customize a package, or need
                help with a booking? Send us a message and our specialists will
                get back to you.
              </p>
            </motion.div>
          </section>

          <section className="contact-section">
            <div className="contact-main__grid">
              <motion.div
                className="contact-info"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
              >
                <h2>Contact Information</h2>
                <p className="contact-info__lead">
                  Reach out directly through email or phone, or send your trip
                  details using the inquiry form.
                </p>

                <div className="contact-info__list">
                  {contactDetails.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="contact-info-card">
                        <div className="contact-info-card__icon">
                          <Icon
                            size={20}
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <span className="contact-info-card__label">
                            {item.label}
                          </span>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="contact-info-card__value contact-info-card__link"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="contact-info-card__value">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="contact-note">
                  <h3>Custom Itinerary Help</h3>
                  <p>
                    Share your preferred travel month, number of travellers, and
                    favourite destination such as Switzerland, Maldives, Dubai,
                    Turkey, or Japan for faster recommendations.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="contact-form-wrap"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08 }}
              >
                {submitted ? (
                  <div className="contact-success">
                    <CheckCircle2
                      size={46}
                      strokeWidth={1.5}
                      className="contact-success__icon"
                      aria-hidden="true"
                    />
                    <h2>Message Received</h2>
                    <p>
                      Thank you, <strong>{formData.name}</strong>. Our team has
                      received your inquiry and will reply to{" "}
                      <strong>{formData.email}</strong> shortly.
                    </p>
                    <button
                      type="button"
                      className="contact-submit"
                      onClick={handleReset}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <h2>Send a Message</h2>

                    <div className="contact-form__row">
                      <div className="contact-field">
                        <label htmlFor="contact-name">Full Name</label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.name)}
                        />
                        {errors.name && (
                          <span className="contact-error">{errors.name}</span>
                        )}
                      </div>

                      <div className="contact-field">
                        <label htmlFor="contact-email">Email Address</label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email && (
                          <span className="contact-error">{errors.email}</span>
                        )}
                      </div>
                    </div>

                    <div className="contact-form__row">
                      <div className="contact-field">
                        <label htmlFor="contact-phone">Phone (Optional)</label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          placeholder="+92 300 0000000"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="contact-field">
                        <label htmlFor="contact-destination">
                          Destination (Optional)
                        </label>
                        <select
                          id="contact-destination"
                          name="destination"
                          value={formData.destination}
                          onChange={handleChange}
                        >
                          <option value="">Choose a destination</option>
                          {destinationOptions.map((place) => (
                            <option key={place} value={place}>
                              {place}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-subject">Subject</label>
                      <select
                        id="contact-subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.subject)}
                      >
                        <option value="">Select a topic</option>
                        <option value="Custom Package">Custom Package</option>
                        <option value="Booking Support">Booking Support</option>
                        <option value="Group Travel">Group Travel</option>
                        <option value="General Question">
                          General Question
                        </option>
                      </select>
                      {errors.subject && (
                        <span className="contact-error">{errors.subject}</span>
                      )}
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-message">Your Message</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows="5"
                        placeholder="Tell us about your preferred dates, travellers, and trip goals..."
                        value={formData.message}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.message)}
                      />
                      {errors.message && (
                        <span className="contact-error">{errors.message}</span>
                      )}
                    </div>

                    <button type="submit" className="contact-submit">
                      Send Message
                      <Send size={16} aria-hidden="true" />
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </section>

          <section className="contact-section contact-section--teal">
            <div className="contact-faq__inner">
              <div className="contact-faq__head">
                <span className="contact-label">Quick Answers</span>
                <h2>Frequently Asked Questions</h2>
              </div>

              <div className="contact-faq__list">
                {faqs.map((item, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div
                      key={item.question}
                      className={`contact-faq-item ${isOpen ? "is-open" : ""}`}
                    >
                      <button
                        type="button"
                        className="contact-faq-item__trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          size={18}
                          className="contact-faq-item__icon"
                          aria-hidden="true"
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            className="contact-faq-item__panel"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <p>{item.answer}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>
      </div>
    </MotionConfig>
  );
}

export default Contact;
