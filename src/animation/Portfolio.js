const SMOOTH_EASE = [0.22, 1, 0.36, 1];

export const getPortfolioItemMotion = (index = 0) => ({
  initial: { scale: 0.95, opacity: 0, y: 22 },
  whileInView: { scale: 1, opacity: 1, y: 0 },
  transition: {
    duration: 0.95,
    delay: (index % 3) * 0.18,
    ease: SMOOTH_EASE,
  },
  viewport: { once: true, amount: 0.08 },
});
