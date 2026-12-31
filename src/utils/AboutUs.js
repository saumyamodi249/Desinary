// ============================================================
// src/utils/AboutUs.js — utility helpers for AboutUs page.
// ============================================================

export function getFallbackAvatar(index) {
  const gender = index % 2 === 0 ? "women" : "men";
  return `https://randomuser.me/api/portraits/${gender}/${(index % 50) + 10}.jpg`;
}

export function getVmsSteppedStyle({
  index,
  total,
  stepOffset,
  marginTopStep,
  desktop = false,
}) {
  const leftOffset = index * stepOffset;
  const maxOffset = (total - 1) * stepOffset;

  if (desktop) {
    return {
      top: `${index * 180}px`,
      left: `${leftOffset}px`,
      width: `calc(100% - ${maxOffset}px)`,
      minHeight: index === 2 ? "260px" : "220px",
      zIndex: index + 10,
    };
  }

  return {
    marginLeft: `${leftOffset}px`,
    width: `calc(100% - ${maxOffset}px)`,
    marginTop: index === 0 ? "0px" : `${marginTopStep}px`,
    zIndex: index + 10,
  };
}
