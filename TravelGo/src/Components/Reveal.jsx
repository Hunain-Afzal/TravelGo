import { motion } from "motion/react";

// Shared scroll reveal used by the Home sections
function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay }}>
      {children}
    </motion.div>
  );
}
export default Reveal;
