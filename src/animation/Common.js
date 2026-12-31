const SMOOTH_EASE = [0.22, 1, 0.36, 1];

export const PAGE_TRANSITION_VARIANTS = {
  initial: {
    opacity: 0,
    y: 16,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: SMOOTH_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.35,
      ease: SMOOTH_EASE,
    },
  },
};

export const FOOTER_REVEAL_MOTION = {
  initial: {
    opacity: 0,
    y: 30,
  },
  whileInView: {
    opacity: 1,
    y: 0,
  },
  viewport: {
    once: true,
    amount: 0.1,
  },
  transition: {
    duration: 1.0,
    ease: SMOOTH_EASE,
  },
};

export const FOOTER_BUTTON_MOTION = {
  whileHover: {
    y: -3,
    transition: { duration: 0.32, ease: SMOOTH_EASE },
  },
  whileTap: {
    scale: 0.97,
  },
};

export const getFooterItemMotion = (
  delay = 0,
  { y = 20, duration = 0.85, hoverY } = {}
) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration, delay: delay * 0.85, ease: SMOOTH_EASE },
  ...(hoverY !== undefined
    ? { whileHover: { y: hoverY, transition: { duration: 0.3, ease: SMOOTH_EASE } } }
    : {}),
});
