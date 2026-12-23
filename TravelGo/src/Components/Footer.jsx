import { Mail, MapPin, Phone } from "lucide-react";
import "../Styles/Footer.css";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const destinations = ["Switzerland", "Maldives", "Dubai", "Turkey", "Japan"];

// Replace these with TravelGo's real profile links
const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: <path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z" />,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="m10 9 5 3-5 3z" />
      </>
    ),
  },
  {
    label: "Twitter/X",
    href: "https://x.com/",
    icon: <path d="M4 4l11.5 16H20L8.5 4zM4 20l6.8-7.3M20 4l-6.8 7.3" />,
  },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <a href="/" className="footer__logo">
            Travel<span>Go</span>
          </a>
          <p>
            Thoughtfully crafted journeys to extraordinary places, designed for
            travellers who value experience.
          </p>
          <ul className="footer__socials">
            {socials.map(({ label, href, icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links">
          <h2 className="footer__title">Quick Links</h2>
          <ul className="footer__list">
            {quickLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Popular destinations">
          <h2 className="footer__title">Popular Destinations</h2>
          <ul className="footer__list">
            {destinations.map((place) => (
              <li key={place}>
                <a href="/destinations">{place}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__title">Contact</h2>
          <address>
            <ul className="footer__list footer__contact">
              <li>
                <Mail size={17} strokeWidth={1.5} aria-hidden="true" />
                <a href="mailto:info@travelgo.com">info@travelgo.com</a>
              </li>
              <li>
                <Phone size={17} strokeWidth={1.5} aria-hidden="true" />
                <a href="tel:+923001234567">+92 300 1234567</a>
              </li>
              <li>
                <MapPin size={17} strokeWidth={1.5} aria-hidden="true" />
                <span>Karachi, Pakistan</span>
              </li>
            </ul>
          </address>
        </div>
      </div>

      <div className="footer__bottom">
        <p>Copyright © 2026 TravelGo. All Rights Reserved.</p>
        <div className="footer__legal">
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;