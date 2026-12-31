export function parseStatValue(value) {
  const match = String(value).match(/^(\d+)(.*)$/);
  return {
    number: match ? Number(match[1]) : 0,
    suffix: match ? match[2] : "",
  };
}

export function splitTransformTitle(banner) {
  const title =
    banner.title ||
    `${banner.titleLine1 || ""} ${banner.titleLine2 || ""}`.trim();
  const breakWord = "With";
  const breakIndex = title.indexOf(breakWord);
  return {
    line1: breakIndex !== -1 ? title.slice(0, breakIndex).trimEnd() : title,
    line2: breakIndex !== -1 ? title.slice(breakIndex) : "",
  };
}
