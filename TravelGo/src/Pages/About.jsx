import { MotionConfig, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Compass,
  Globe,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "../Components/Navbar";
import "../Styles/About.css";

const stats = [
  { value: "12K+", label: "Happy Travellers" },
  { value: "45+", label: "Curated Routes" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "24/7", label: "Travel Support" },
];

const destinations = ["Switzerland", "Maldives", "Dubai", "Turkey", "Japan"];

const values = [
  {
    icon: Compass,
    title: "Curated Routes",
    description:
      "Every itinerary is carefully structured so you spend less time planning and more time enjoying each destination.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Pricing",
    description:
      "Clear package breakdowns with no hidden fees, helping you plan every trip with complete confidence.",
  },
  {
    icon: Globe,
    title: "Local Authenticity",
    description:
      "We collaborate with trusted local guides and verified stays so every journey feels genuine and memorable.",
  },
  {
    icon: Award,
    title: "Dedicated Care",
    description:
      "From planning and hotel selection to mid-trip updates, our team stays ready to support you at every step.",
  },
];

const team = [
  {
    name: "Tariq Mahmood",
    role: "Founder & Head of Routes",
    bio: "Over a decade designing thoughtfully paced journeys across Europe, Asia, and island retreats.",
    initials: "TM",
  },
  {
    name: "Ayesha Siddiqui",
    role: "Lead Travel Designer",
    bio: "Specializes in honeymoon escapes, boutique stays, and seamless multi-city itineraries.",
    initials: "AS",
  },
  {
    name: "Bilal Qureshi",
    role: "Operations & Partnerships",
    bio: "Manages trusted partnerships with resorts, airlines, and certified regional guides.",
    initials: "BQ",
  },
  {
    name: "Sana Farooq",
    role: "Guest Experience Lead",
    bio: "Makes sure every traveller gets fast, personal assistance before departure and on the road.",
    initials: "SF",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function About() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="about-page">
        <Navbar />

        <main>
          <section className="about-section about-hero">
            <motion.div
              className="about-hero__content"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <span className="about-eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                Our Story
              </span>
              <h1>Thoughtfully Crafted Journeys</h1>
              <p className="about-hero__text">
                TravelGo was built for travellers who value experience over
                rushing from place to place. From alpine landscapes in
                Switzerland to serene coastlines in the Maldives, we design
                trips that stay with you long after you return home.
              </p>
              <div className="about-actions">
                <a href="/packages" className="about-btn about-btn--gold">
                  Explore Packages
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href="/contact" className="about-btn">
                  Contact Us
                </a>
              </div>
            </motion.div>
          </section>

          <section className="about-section about-section--teal about-stats">
            <div className="about-stats__grid">
              {stats.map((item, index) => (
                <motion.div
                  key={item.label}
                  className="about-stat-card"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.45, delay: index * 0.08 },
                    },
                  }}
                >
                  <span className="about-stat-card__value">{item.value}</span>
                  <span className="about-stat-card__label">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="about-section">
            <div className="about-story__grid">
              <motion.div
                className="about-story__copy"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <span className="about-label">Who We Are</span>
                <h2>Travel Designed Around Experience</h2>
                <p>
                  Operating from Karachi, Pakistan, TravelGo brings together
                  route specialists and hospitality partners to remove the
                  stress from planning international and regional getaways.
                </p>
                <p>
                  Whether you are exploring vibrant city streets in Dubai and
                  Tokyo, historical architecture in Turkey, or quiet ocean
                  villas, every detail is handled with care so you can focus on
                  the journey itself.
                </p>
                <div className="about-regions">
                  {destinations.map((place) => (
                    <a
                      key={place}
                      href="/destinations"
                      className="about-region-link"
                    >
                      {place}
                    </a>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="about-story__panel"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <div className="about-story__badge">
                  <Users size={18} aria-hidden="true" />
                  <span>Solo, Couple, Family &amp; Group Travel</span>
                </div>
                <h3>Our Promise</h3>
                <ul className="about-promise-list">
                  <li>Handpicked hotels matched to your comfort and style</li>
                  <li>
                    Flexible schedules tailored to your preferred travel dates
                  </li>
                  <li>Verified local hosts and reliable private transport</li>
                  <li>Responsive human support before and during your trip</li>
                </ul>
              </motion.div>
            </div>
          </section>

          <section className="about-section about-section--teal">
            <motion.div
              className="about-section-head"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <span className="about-label">Why TravelGo</span>
              <h2>Values That Guide Every Mile</h2>
            </motion.div>

            <div className="about-values__grid">
              {values.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.title}
                    className="about-value-card"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.45, delay: index * 0.08 },
                      },
                    }}
                  >
                    <div className="about-value-card__icon">
                      <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </motion.article>
                );
              })}
            </div>
          </section>

          <section className="about-section">
            <motion.div
              className="about-section-head"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <span className="about-label">The People</span>
              <h2>Meet Our Travel Specialists</h2>
            </motion.div>

            <div className="about-team__grid">
              {team.map((member, index) => (
                <motion.article
                  key={member.name}
                  className="about-team-card"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.45, delay: index * 0.08 },
                    },
                  }}
                >
                  <div className="about-team-card__avatar">
                    {member.initials}
                  </div>
                  <h3>{member.name}</h3>
                  <span className="about-team-card__role">{member.role}</span>
                  <p>{member.bio}</p>
                </motion.article>
              ))}
            </div>
          </section>

          <section className="about-section about-cta">
            <motion.div
              className="about-cta__box"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeUp}
            >
              <div>
                <span className="about-label">Ready to Travel</span>
                <h2>Plan Your Next Escape With Us</h2>
                <p>
                  Tell us where you want to go and when you plan to travel. Our
                  team will prepare a personalized itinerary built around you.
                </p>
              </div>
              <div className="about-actions">
                <a href="/booking" className="about-btn about-btn--gold">
                  Start Booking
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href="/contact" className="about-btn">
                  Get In Touch
                </a>
              </div>
            </motion.div>
          </section>
        </main>
      </div>
    </MotionConfig>
  );
}

export default About;
