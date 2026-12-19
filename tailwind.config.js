module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx,json}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
    },
    extend: {
      colors: {
        brand: {
          teal: "#2dd4bf",
          navy: "#020617",
        },
        lab: {
          wall: "var(--lab-wall)",
          floor: "var(--lab-floor)",
          ink: "var(--lab-ink)",
          cream: "var(--lab-cream)",
          coral: "var(--lab-coral)",
          teal: "var(--lab-teal)",
          wood: "var(--lab-wood)",
          mint: "var(--lab-mint)",
          amber: "var(--lab-amber)",
          paper: "var(--lab-paper)",
        },
      },
      boxShadow: {
        glow: "0 10px 40px rgba(45, 212, 191, 0.4)",
        hard: "4px 4px 0 rgba(27, 26, 23, 0.25)",
      },
    },
    fontFamily: {
      sans: ["var(--font-space-grotesk)", "ui-sans-serif", "system-ui"],
      pixel: ["var(--font-pixel)", "ui-sans-serif", "sans-serif"],
      mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
