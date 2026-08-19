/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "#F5F7FA",
        surface: "#FFFFFF",
        ink: "#0B1220",
        "ink-soft": "#4B5563",
        line: "#E2E5EA",
        primary: {
          DEFAULT: "#2D5BFF",
          soft: "#EEF1FF",
          dark: "#1E3FCC",
        },
        accent: {
          DEFAULT: "#00C2A8",
          soft: "#E3FBF7",
        },
        dark: {
          bg: "#0B1220",
          surface: "#121A2B",
          line: "#232D42",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,18,32,0.04), 0 8px 24px -8px rgba(11,18,32,0.08)",
        "card-hover": "0 4px 8px rgba(11,18,32,0.06), 0 16px 40px -12px rgba(11,18,32,0.14)",
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};
