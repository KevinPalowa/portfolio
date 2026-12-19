/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx,json}",
  ],
  theme: {
    extend: {
      colors: {
        os: {
          desktop: "var(--os-desktop)",
          bar: "var(--os-bar)",
          title: "var(--os-title)",
          window: "var(--os-window)",
          cream: "var(--os-cream)",
          ink: "var(--os-ink)",
          coral: "var(--os-coral)",
          amber: "var(--os-amber)",
          mint: "var(--os-mint)",
          cobalt: "var(--os-cobalt)",
          pink: "var(--os-pink)",
          tan: "var(--os-tan)",
        },
      },
      fontFamily: {
        sans: ["var(--font-instrument)", "ui-sans-serif", "system-ui", "sans-serif"],
        pixel: ["var(--font-pixel)", "ui-sans-serif", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
