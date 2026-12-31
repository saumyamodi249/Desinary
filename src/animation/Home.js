const SMOOTH_EASE = [0.22, 1, 0.36, 1];

export const HERO_TITLE_LINE1_MOTION = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1.05, delay: 0, ease: SMOOTH_EASE },
  viewport: { amount: 0.1, once: true },
};

export const HERO_TITLE_LINE2_MOTION = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1.05, delay: 0.18, ease: SMOOTH_EASE },
  viewport: { amount: 0.1, once: true },
};

export const HERO_DESC_MOTION = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1.0, delay: 0.32, ease: SMOOTH_EASE },
  viewport: { amount: 0.1, once: true },
};

export const HERO_BUTTON_MOTION = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  whileHover: { y: -2, transition: { duration: 0.3, ease: SMOOTH_EASE } },
  whileTap: { scale: 0.97 },
  transition: { duration: 0.9, delay: 0.46, ease: SMOOTH_EASE },
  viewport: { amount: 0.1, once: true },
};

export const getHeroAvatarMotion = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  whileHover: { y: -6, scale: 1.08, transition: { duration: 0.35, ease: SMOOTH_EASE } },
  transition: { duration: 0.9, delay: delay * 0.8, ease: SMOOTH_EASE },
  viewport: { once: true, amount: 0, margin: "0px 0px -20px 0px" },
});

export const HERO_CLIENT_COUNT_MOTION = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.95, delay: 0.48, ease: SMOOTH_EASE },
  viewport: { once: true, amount: 0, margin: "0px 0px -20px 0px" },
};

export const MEET_STAT_MOTION = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.95, ease: SMOOTH_EASE },
  viewport: { once: true, amount: 0.15 },
};

export const JOURNEY_IMAGE_MOTION = {
  initial: { scale: 1 },
  whileInView: { scale: 1.05 },
  whileHover: { scale: 1.08, transition: { duration: 0.7, ease: SMOOTH_EASE } },
  transition: { duration: 1.35, ease: SMOOTH_EASE },
  viewport: { once: true, amount: 0.2 },
};

export const getFeatureItemMotion = (index) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: {
    duration: 1.0,
    delay: index * 0.14,
    ease: SMOOTH_EASE,
  },
  viewport: { once: true, amount: 0.1 },
});

export const TRANSFORM_BANNER_MOTION = {
  initial: { opacity: 0, scale: 0.95, y: 20 },
  whileInView: { opacity: 1, scale: 1, y: 0 },
  transition: { duration: 1.05, ease: SMOOTH_EASE },
  viewport: { once: true, amount: 0.15 },
};

export const BEFORE_AFTER_CONTAINER_MOTION = {
  viewport: { once: true, amount: 0.2 },
};

export const BEFORE_AFTER_SPLIT_ANIMATION = {
  keyframes: [50, 85, 15, 50],
  options: {
    duration: 2.8,
    times: [0, 0.28, 0.72, 1],
    ease: [0.45, 0, 0.55, 1],
  },
};
