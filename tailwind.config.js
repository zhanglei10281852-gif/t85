/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,vue}"],
  theme: {
    container: {
      center: true,
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      colors: {
        app: {
          bg: "var(--color-bg-primary)",
          "bg-secondary": "var(--color-bg-secondary)",
          card: "var(--color-bg-card)",
          hover: "var(--color-bg-hover)",
          text: "var(--color-text-primary)",
          "text-secondary": "var(--color-text-secondary)",
          muted: "var(--color-text-muted)",
          red: "var(--color-accent-red)",
          "red-light": "var(--color-accent-red-light)",
          gold: "var(--color-accent-gold)",
          green: "var(--color-accent-green)",
          border: "var(--color-border)",
          "border-strong": "var(--color-border-strong)",
          success: "var(--color-success)",
          error: "var(--color-error)",
        },
      },
      fontFamily: {
        sans: [
          '"Source Han Sans CN"',
          '"PingFang SC"',
          '"Microsoft YaHei"',
          "-apple-system",
          "sans-serif",
        ],
        serif: [
          '"Source Han Serif SC"',
          '"Noto Serif SC"',
          '"SimSun"',
          "serif",
        ],
      },
      boxShadow: {
        card: "0 4px 16px var(--color-shadow)",
        "card-hover": "0 8px 32px var(--color-shadow-strong)",
      },
      transitionTimingFunction: {
        bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      },
    },
  },
  plugins: [],
};
