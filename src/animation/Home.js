// ============================================================
// src/animation/Home.js — motion configs for all Home sections.
// ============================================================

export const HERO_TITLE_LINE1_MOTION = {
  initial: { opacity: 0, y: 170 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0, ease: "easeOut" },
  viewport: { amount: 0.2, once: true },
};

export const HERO_TITLE_LINE2_MOTION = {
  initial: { opacity: 0, y: 170 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0.25, ease: "easeOut" },
  viewport: { amount: 0.2, once: true },
};

export const HERO_DESC_MOTION = {
  initial: { opacity: 0, y: 170 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0.25, ease: "easeOut" },
  viewport: { amount: 0.2, once: true },
};

export const HERO_BUTTON_MOTION = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0.4, ease: "easeInOut" },
  viewport: { amount: 0.2, once: true },
};

export const getHeroAvatarMotion = (delay = 0) => ({
  initial: { opacity: 0, y: 70 },
  whileInView: { opacity: 1, y: 0 },
  whileHover: { y: -8, scale: 1.1 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
  viewport: { once: true, amount: 0, margin: "0px 0px -50px 0px" },
});

export const HERO_CLIENT_COUNT_MOTION = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, amount: 0, margin: "0px 0px -50px 0px" },
};

export const MEET_STAT_MOTION = {
  initial: { opacity: 0, y: 35 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, amount: 0.3 },
};

export const JOURNEY_IMAGE_MOTION = {
  initial: { scale: 1 },
  whileInView: { scale: 1.08 },
  whileHover: { scale: 1.12 },
  transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, amount: 0.35 },
};

export const getFeatureItemMotion = (index) => ({
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: {
    duration: 0.9,
    delay: index * 0.14,
    ease: [0.22, 1, 0.36, 1],
  },
  viewport: { once: true, amount: 0.2 },
});

export const TRANSFORM_BANNER_MOTION = {
  initial: { opacity: 0, scale: 0.92 },
  whileInView: { opacity: 1, scale: 1 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, amount: 0.2 },
};

export const BEFORE_AFTER_CONTAINER_MOTION = {
  initial: { opacity: 0, scale: 1 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" },
};

export const BEFORE_AFTER_SPLIT_ANIMATION = {
  keyframes: [50, 85, 15, 50],
  options: {
    duration: 2.5,
    times: [0, 0.28, 0.72, 1],
    ease: "easeInOut",
  },
};

export const FAQ_SECTION_MOTION = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: "easeOut" },
};
