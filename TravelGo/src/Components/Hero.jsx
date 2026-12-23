import { motion } from "motion/react";
import "../Styles/Hero.css";

const rise = (delay) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay } });

function Hero() {
  return (
    <section className="hero">
      <img className="hero__image" src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2000&q=80" alt="Mountain peaks rising above the clouds" />
      <div className="hero__content">
        <motion.h1 {...rise(0.2)}>THE WORLD IS YOURS TO DISCOVER</motion.h1>
        <motion.p {...rise(0.45)}>Go beyond the ordinary. Discover extraordinary destinations, unforgettable experiences and journeys designed around you.</motion.p>
        <motion.div className="hero__actions" {...rise(0.7)}>
          <a href="/destinations" className="btn btn--gold">Explore Destinations</a>
          <a href="/packages" className="btn">View Packages</a>
        </motion.div>
      </div>
    </section>
  );
}
export default Hero;
