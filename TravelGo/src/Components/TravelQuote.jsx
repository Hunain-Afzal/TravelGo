import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import "../Styles/TravelQuote.css";

const words = "Travel is not just about discovering new places. It is about discovering a new perspective of life.".split(" ");

function Word({ children, progress, range, still }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity: still ? 1 : opacity }}>{children} </motion.span>;
}

function TravelQuote() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.5"] });
  return (
    <section className="quote" ref={ref}>
      <blockquote>
        {words.map((word, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} still={still}>{word}</Word>
        ))}
      </blockquote>
    </section>
  );
}
export default TravelQuote;
