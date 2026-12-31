const SMOOTH_EASE = [0.22, 1, 0.36, 1];

export const ABOUT_HERO_IMAGE_MOTION = {
  initial: { opacity: 0, scale: 1.04 },
  whileInView: { opacity: 1, scale: 1 },
  transition: { duration: 1.15, ease: SMOOTH_EASE },
  viewport: { once: true, amount: 0.1 },
};

export const getVmsMobileCardMotion = (index) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: {
    duration: 0.95,
    delay: index * 0.16,
    ease: SMOOTH_EASE,
  },
  viewport: { once: true, amount: 0.1 },
});

export const getVmsTabletCardMotion = (index) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: {
    duration: 1.0,
    delay: index * 0.18,
    ease: SMOOTH_EASE,
  },
  viewport: { once: true, amount: 0.1 },
});

export const getVmsDesktopCardMotion = (index, extraSeparation) => ({
  initial: { opacity: 0, y: 40 + extraSeparation },
  whileInView: {
    opacity: [0, 1, 1],
    y: [40 + extraSeparation, extraSeparation, 0],
  },
  transition: {
    duration: 1.35,
    delay: index * 0.22,
    times: [0, 0.45, 1],
    ease: SMOOTH_EASE,
  },
  viewport: { once: true, amount: 0.15 },
});

export const INVESTMENT_BANNER_MOTION = {
  initial: { opacity: 0, scale: 0.95, y: 20 },
  whileInView: { opacity: 1, scale: 1, y: 0 },
  transition: { duration: 1.05, ease: SMOOTH_EASE },
  viewport: { once: true, amount: 0.15 },
};
