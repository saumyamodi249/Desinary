const SMOOTH_EASE = [0.22, 1, 0.36, 1];

export const CONTACT_SECTION_MOTION = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.95, ease: SMOOTH_EASE },
  viewport: { once: true, amount: 0.12 },
};
