export const PAGE_TRANSITION_VARIANTS = {
  initial: {
    opacity: 0,
    y: 16,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: 0.26,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const FOOTER_REVEAL_MOTION = {
  initial: {
    opacity: 0,
    y: 70,
  },
  whileInView: {
    opacity: 1,
    y: 0,
  },
  viewport: {
    once: true,
    amount: 0.15,
  },
  transition: {
    duration: 0.9,
    ease: [0.22, 1, 0.36, 1],
  },
};

export const FOOTER_BUTTON_MOTION = {
  whileHover: {
    y: -4,
  },
  whileTap: {
    scale: 0.97,
  },
};

export const getFooterItemMotion = (delay = 0, { y = 30, duration = 0.65, hoverY } = {}) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration, delay, ease: [0.22, 1, 0.36, 1] },
  ...(hoverY !== undefined ? { whileHover: { y: hoverY } } : {}),
});
