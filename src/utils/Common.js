export function scrollToTopSmooth() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

export function resolvePublicPath(src) {
  if (!src) return "";
  return src.startsWith("/") ? src : `/${src}`;
}
