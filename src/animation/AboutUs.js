// ============================================================
// src/animation/AboutUs.js — motion configs for AboutUs sections.
// ============================================================

export const ABOUT_HERO_IMAGE_MOTION = {
  initial: { scale: 1, y: 0 },
  whileInView: { scale: 1.05, y: 0 },
  transition: { duration: 0.72, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 },
};

export const getVmsMobileCardMotion = (index) => ({
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  transition: {
    duration: 0.7,
    delay: index * 0.14,
    ease: [0.22, 1, 0.36, 1],
  },
  viewport: { once: true, amount: 0.2 },
});

export const getVmsTabletCardMotion = (index) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: {
    duration: 0.8,
    delay: index * 0.16,
    ease: [0.22, 1, 0.36, 1],
  },
  viewport: { once: true, amount: 0.15 },
});

export const getVmsDesktopCardMotion = (index, extraSeparation) => ({
  initial: { opacity: 0, y: 60 + extraSeparation },
  whileInView: {
    opacity: [0, 1, 1],
    y: [60 + extraSeparation, extraSeparation, 0],
  },
  transition: {
    duration: 1.3,
    delay: index * 0.2,
    times: [0, 0.45, 1],
    ease: [0.22, 1, 0.36, 1],
  },
  viewport: { once: true, amount: 0.2 },
});

export const INVESTMENT_BANNER_MOTION = {
  initial: { opacity: 0, scale: 0.92 },
  whileInView: { opacity: 1, scale: 1 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, amount: 0.2 },
};
