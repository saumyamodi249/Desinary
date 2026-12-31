// ============================================================
// src/hooks/Portfolio.js — custom hooks for Portfolio page.
// ============================================================

import { useState } from "react";
import { filterPortfolioByCategory } from "../utils/Portfolio";

export function usePortfolioFilter(items, defaultCategory = "All") {
  const [activeCategory, setActiveCategory] = useState(defaultCategory);
  const filteredData = filterPortfolioByCategory(items, activeCategory);

  return {
    activeCategory,
    setActiveCategory,
    filteredData,
  };
}
