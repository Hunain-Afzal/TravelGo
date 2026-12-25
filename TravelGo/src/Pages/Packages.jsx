import { useMemo, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Clock,
  Search,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import Navbar from "../Components/Navbar";
import { packages } from "../data/travelData";
import "../Styles/Packages.css";

const categories = ["All", "Luxury", "Honeymoon", "Cultural", "Adventure"];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function getInitialSearch() {
  const params = new URLSearchParams(window.location.search);
  return params.get("destination") || "";
}

function Packages() {
  const [search, setSearch] = useState(getInitialSearch);
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");
  const [activePackage, setActivePackage] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = packages.filter((pkg) => {
      const matchesCategory = category === "All" || pkg.category === category;
      const matchesQuery =
        !q ||
        pkg.name.toLowerCase().includes(q) ||
        pkg.destination.toLowerCase().includes(q) ||
        pkg.description.toLowerCase().includes(q) ||
        pkg.includes.some((inc) => inc.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceValue - b.priceValue);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceValue - a.priceValue);
    }
    return list;
  }, [search, category, sortBy]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="pack-page">
        <Navbar />

        <main>
          <section className="pack-hero">
            <motion.div
              className="pack-hero__inner"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <span className="pack-eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                Curated Packages
              </span>
              <h1>Journeys, Thoughtfully Composed</h1>
              <p>
                Complete itineraries with handpicked stays, seamless transfers,
                and local experiences—transparently priced with zero hidden
                fees.
              </p>
            </motion.div>
          </section>

          <section className="pack-controls" aria-label="Filter packages">
            <div className="pack-controls__inner">
              <div className="pack-search">
                <Search size={18} aria-hidden="true" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search package, destination, or perk..."
                  aria-label="Search packages"
                />
              </div>

              <div className="pack-cats" role="tablist" aria-label="Package categories">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={category === cat}
                    className={`pack-pill ${
                      category === cat ? "pack-pill--active" : ""
                    }`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <label className="pack-sort">
                <span>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort packages"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </section>

          <section className="pack-catalog">
            <div className="pack-catalog__meta">
              <p>
                Showing <strong>{filtered.length}</strong>{" "}
                {filtered.length === 1 ? "package" : "packages"}
              </p>
              {(search || category !== "All" || sortBy !== "recommended") && (
                <button
                  type="button"
                  className="pack-reset"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                    setSortBy("recommended");
                  }}
                >
                  Reset filters
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="pack-empty">
                <h3>No packages match your selection</h3>
                <p>
                  Try clearing your search or choosing another travel category.
                </p>
                <button
                  type="button"
                  className="pack-btn pack-btn--gold"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                    setSortBy("recommended");
                  }}
                >
                  View All Packages
                </button>
              </div>
            ) : (
              <div className="pack-grid">
                {filtered.map((pkg) => (
                  <motion.article
                    key={pkg.id}
                    className="pack-card"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45 }}
                  >
                    <div className="pack-card__media">
                      <img src={pkg.image} alt={pkg.alt} loading="lazy" />
                      <span className="pack-card__badge">{pkg.category}</span>
                      <span className="pack-card__rating">
                        <Star size={13} fill="currentColor" aria-hidden="true" />
                        {pkg.rating}
                      </span>
                    </div>

                    <div className="pack-card__body">
                      <p className="pack-card__dest">{pkg.destination}</p>
                      <h2>{pkg.name}</h2>
                      <p className="pack-card__desc">{pkg.description}</p>

                      <div className="pack-card__specs">
                        <span>
                          <Clock size={14} aria-hidden="true" />
                          {pkg.duration}
                        </span>
                        <span>
                          <Users size={14} aria-hidden="true" />
                          {pkg.groupSize}
                        </span>
                      </div>

                      <ul className="pack-card__includes">
                        {pkg.includes.map((item) => (
                          <li key={item}>
                            <Check size={13} aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="pack-card__footer">
                        <div className="pack-card__price">
                          <span>Starting from</span>
                          <strong>{pkg.price}</strong>
                        </div>

                        <div className="pack-card__actions">
                          <button
                            type="button"
                            className="pack-btn"
                            onClick={() => setActivePackage(pkg)}
                          >
                            Itinerary
                          </button>
                          <a href="/booking" className="pack-btn pack-btn--gold">
                            Book Now
                            <ArrowRight size={15} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </section>
        </main>

        {activePackage && (
          <div
            className="pack-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pack-modal-title"
            onClick={() => setActivePackage(null)}
          >
            <div
              className="pack-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="pack-modal__close"
                aria-label="Close itinerary"
                onClick={() => setActivePackage(null)}
              >
                <X size={20} />
              </button>

              <img
                src={activePackage.image}
                alt={activePackage.alt}
                className="pack-modal__img"
              />

              <div className="pack-modal__content">
                <span className="pack-eyebrow">{activePackage.category}</span>
                <h2 id="pack-modal-title">{activePackage.name}</h2>
                <p className="pack-modal__sub">
                  {activePackage.destination} · {activePackage.duration} ·{" "}
                  <strong>{activePackage.price}</strong>
                </p>

                <h3>Day-by-Day Itinerary</h3>
                <ol className="pack-modal__itinerary">
                  {activePackage.itinerary.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>

                <h3>What&apos;s Included</h3>
                <ul className="pack-card__includes pack-card__includes--modal">
                  {activePackage.includes.map((item) => (
                    <li key={item}>
                      <Check size={14} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="pack-modal__actions">
                  <button
                    type="button"
                    className="pack-btn"
                    onClick={() => setActivePackage(null)}
                  >
                    Close
                  </button>
                  <a href="/booking" className="pack-btn pack-btn--gold">
                    Book This Journey
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

export default Packages;
