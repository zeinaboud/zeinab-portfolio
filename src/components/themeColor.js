// Reads a palette colour from index.css, for code that draws on a canvas and
// can't use CSS classes. Example: themeColor("accent") => "#ff8b4a"
export const themeColor = (name) =>
  getComputedStyle(document.documentElement)
    .getPropertyValue(`--color-${name}`)
    .trim();
