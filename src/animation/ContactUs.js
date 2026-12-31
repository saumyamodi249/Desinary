// ============================================================
// src/animation/ContactUs.js — motion configs for ContactUs sections.
// ============================================================

export const CONTACT_SECTION_MOTION = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 },
};
