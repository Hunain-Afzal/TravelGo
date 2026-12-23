import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { Menu, X } from "lucide-react";
import "../Styles/Navbar.css";

const names = ["Home", "Destinations", "Packages", "Booking", "About", "Contact"];
const links = names.map((name) => ({ name, path: name === "Home" ? "/" : `/${name.toLowerCase()}` }));

// overHero: transparent until scrolled (Home only). Default is solid.
function Navbar({ overHero = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const items = links.map(({ name, path }) => (
    <li key={name}>
      <a href={path} aria-current={window.location.pathname === path ? "page" : undefined} onClick={() => setOpen(false)}>{name}</a>
    </li>
  ));

  return (
    <MotionConfig reducedMotion="user">
      <header className={`nav ${!overHero || scrolled || open ? "nav--solid" : ""}`}>
        <nav className="nav__bar" aria-label="Main">
          <a href="/" className="nav__logo">Travel<span>Go</span></a>
          <ul className="nav__links">{items}</ul>
          <button type="button" className="nav__signin">Sign In</button>
          <button type="button" className="nav__toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.div className="nav__mobile" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              <ul>{items}</ul>
              <button type="button" className="nav__signin">Sign In</button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
export default Navbar;
