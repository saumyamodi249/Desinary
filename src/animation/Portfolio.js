// ============================================================
// src/animation/Portfolio.js — motion configs for Portfolio sections.
// ============================================================

export const PORTFOLIO_ITEM_MOTION = {
  initial: { scale: 0.7, opacity: 0 },
  whileInView: { scale: 1, opacity: 1 },
  transition: { duration: 0.9, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 },
};
