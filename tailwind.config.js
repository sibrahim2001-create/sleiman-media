// Deckkraft-Stufen der Vorlage. Zwischenstufen wie /15 oder /85 hatten dort
// keine Wirkung; ergänzt man sie hier, ändert sich das Aussehen einiger Elemente.
const DECKKRAFT = [0, 5, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 95, 100];

const farbe = (name) => `hsl(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.jsx", "./components/**/*.jsx", "./content/**/*.js"],
  theme: {
    opacity: Object.fromEntries(DECKKRAFT.map((n) => [n, String(n / 100)])),
    extend: {
      colors: {
        background: farbe("background"),
        foreground: farbe("foreground"),
        border: farbe("border"),
        primary: {
          DEFAULT: farbe("primary"),
          foreground: farbe("primary-foreground"),
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
