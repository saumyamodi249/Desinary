// ============================================================
// src/utils/Portfolio.js — utility helpers for Portfolio page.
// ============================================================

export function getResponsiveSpan(className) {
  switch (className) {
    case "col-span-4":
      return "col-span-1 md:col-span-1 lg:col-span-4";
    case "col-span-2":
      return "col-span-1 md:col-span-1 lg:col-span-2";
    case "col-span-3":
      return "col-span-1 md:col-span-1 lg:col-span-3";
    case "col-span-6":
      return "col-span-1 md:col-span-3 lg:col-span-6";
    case "col-span-6 row-span-2":
      return "col-span-1 md:col-span-3 lg:col-span-6 lg:row-span-2";
    default:
      return "col-span-1 md:col-span-1 lg:col-span-2";
  }
}

export function filterPortfolioByCategory(items, category) {
  return category === "All"
    ? items
    : items.filter((item) => item.category === category);
}
