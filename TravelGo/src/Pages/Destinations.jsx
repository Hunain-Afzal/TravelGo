import { useMemo, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Compass,
  MapPin,
  Search,
  Star,
  X,
} from "lucide-react";
import Navbar from "../Components/Navbar";
import { destinations } from "../data/travelData";
import "../Styles/Destinations.css";

const regions = ["All", "Europe", "Asia", "Middle East", "South Asia"];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function Destinations() {
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [activeDestination, setActiveDestination] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return destinations.filter((dest) => {
      const matchesRegion =
        selectedRegion === "All" || dest.region === selectedRegion;
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.description.toLowerCase().includes(q) ||
        dest.highlights.some((h) => h.toLowerCase().includes(q));
      return matchesRegion && matchesQuery;
    });
  }, [search, selectedRegion]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="dest-page">
        <Navbar />

        <main>
          <section className="dest-hero">
            <motion.div
              className="dest-hero__inner"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <span className="dest-eyebrow">
                <Compass size={14} aria-hidden="true" />
                Curated Destinations
              </span>
              <h1>Places That Stay With You</h1>
              <p>
                Explore handpicked coastlines, alpine valleys, and cultural
                capitals across the globe—each chosen for depth, beauty, and
                unhurried pacing.
              </p>
            </motion.div>
          </section>

          <section className="dest-controls" aria-label="Filter destinations">
            <div className="dest-controls__inner">
              <div className="dest-search">
                <Search size={18} aria-hidden="true" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search destination, vibe, or highlight..."
                  aria-label="Search destinations"
                />
              </div>

              <div className="dest-regions" role="tablist" aria-label="Regions">
                {regions.map((region) => (
                  <button
                    key={region}
                    type="button"
                    role="tab"
                    aria-selected={selectedRegion === region}
                    className={`dest-pill ${
                      selectedRegion === region ? "dest-pill--active" : ""
                    }`}
                    onClick={() => setSelectedRegion(region)}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="dest-catalog">
            <div className="dest-catalog__meta">
              <p>
                Showing <strong>{filtered.length}</strong>{" "}
                {filtered.length === 1 ? "destination" : "destinations"}
              </p>
              {(search || selectedRegion !== "All") && (
                <button
                  type="button"
                  className="dest-reset"
                  onClick={() => {
                    setSearch("");
                    setSelectedRegion("All");
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="dest-empty">
                <h3>No destinations match your search</h3>
                <p>
                  Try another keyword or reset the region filter to view all
                  curated places.
                </p>
                <button
                  type="button"
                  className="dest-btn dest-btn--gold"
                  onClick={() => {
                    setSearch("");
                    setSelectedRegion("All");
                  }}
                >
                  Show All Destinations
                </button>
              </div>
            ) : (
              <div className="dest-grid">
                {filtered.map((dest) => (
                  <motion.article
                    key={dest.id}
                    className="dest-card"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45 }}
                  >
                    <div className="dest-card__media">
                      <img src={dest.image} alt={dest.alt} loading="lazy" />
                      <span className="dest-card__badge">{dest.region}</span>
                      <span className="dest-card__rating">
                        <Star size={13} fill="currentColor" aria-hidden="true" />
                        {dest.rating}
                      </span>
                    </div>

                    <div className="dest-card__body">
                      <div className="dest-card__head">
                        <h2>{dest.name}</h2>
                        <span className="dest-card__price">
                          From {dest.startingPrice}
                        </span>
                      </div>
                      <p className="dest-card__desc">{dest.description}</p>

                      <p className="dest-card__season">
                        <Calendar size={14} aria-hidden="true" />
                        Best time: {dest.bestTime}
                      </p>

                      <ul className="dest-card__tags">
                        {dest.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>

                      <div className="dest-card__actions">
                        <button
                          type="button"
                          className="dest-btn"
                          onClick={() => setActiveDestination(dest)}
                        >
                          View Details
                        </button>
                        <a
                          href={`/packages?destination=${encodeURIComponent(
                            dest.name
                          )}`}
                          className="dest-btn dest-btn--gold"
                        >
                          Packages
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </section>
        </main>

        {activeDestination && (
          <div
            className="dest-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dest-modal-title"
            onClick={() => setActiveDestination(null)}
          >
            <div
              className="dest-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="dest-modal__close"
                aria-label="Close destination details"
                onClick={() => setActiveDestination(null)}
              >
                <X size={20} />
              </button>

              <img
                src={activeDestination.image}
                alt={activeDestination.alt}
                className="dest-modal__img"
              />

              <div className="dest-modal__content">
                <div className="dest-modal__top">
                  <span className="dest-eyebrow">
                    <MapPin size={13} aria-hidden="true" />
                    {activeDestination.region}
                  </span>
                  <span className="dest-card__rating dest-card__rating--inline">
                    <Star size={14} fill="currentColor" aria-hidden="true" />
                    {activeDestination.rating}
                  </span>
                </div>

                <h2 id="dest-modal-title">{activeDestination.name}</h2>
                <p className="dest-modal__desc">
                  {activeDestination.longDescription}
                </p>

                <div className="dest-modal__info">
                  <div>
                    <span>Best Season</span>
                    <strong>{activeDestination.bestTime}</strong>
                  </div>
                  <div>
                    <span>Starting From</span>
                    <strong>{activeDestination.startingPrice}</strong>
                  </div>
                </div>

                <h3>Signature Highlights</h3>
                <ul className="dest-card__tags">
                  {activeDestination.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="dest-modal__actions">
                  <a
                    href={`/packages?destination=${encodeURIComponent(
                      activeDestination.name
                    )}`}
                    className="dest-btn"
                  >
                    Explore Packages
                  </a>
                  <a href="/booking" className="dest-btn dest-btn--gold">
                    Book This Trip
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

export default Destinations;
