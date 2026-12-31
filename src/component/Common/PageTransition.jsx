import { motion } from "motion/react";
import { PAGE_TRANSITION_VARIANTS } from "../../animation/Common";

export default function PageTransition({ children }) {
  return (
    <motion.div
      variants={PAGE_TRANSITION_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full flex-1"
    >
      {children}
    </motion.div>

  );
}
