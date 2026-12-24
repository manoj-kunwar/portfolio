/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F4F1EA",
          2: "#EFEBE2",
          3: "#E7E2D8",
        },
        surface: "#FCFBF8",
        ink: {
          DEFAULT: "#12110F",
          2: "#1C1A17",
          3: "#2C2925",
        },
        accent: {
          DEFAULT: "#FF5A2B",
          deep: "#C93E14",
          soft: "#FFE7DD",
          light: "#FFB7A1",
        },
        muted: "#625F59",
        faint: "#676259",
        line: "#E2DCD1",
      },
      fontFamily: {
        sans: ['"Geist Variable"', "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "Cambria", "serif"],
        mono: ['"Geist Mono Variable"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(18,17,15,0.04), 0 14px 34px -18px rgba(18,17,15,0.16)",
        lift: "0 30px 70px -28px rgba(18,17,15,0.38)",
        dock: "0 20px 45px -14px rgba(18,17,15,0.5)",
        sheet: "0 -24px 80px -20px rgba(18,17,15,0.4)",
        badge: "0 10px 24px -10px rgba(18,17,15,0.45)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "pulse-dot": {
          "0%": { boxShadow: "0 0 0 0 rgba(34,197,94,0.45)" },
          "70%": { boxShadow: "0 0 0 7px rgba(34,197,94,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(34,197,94,0)" },
        },
        "sheet-up": {
          from: { transform: "translateY(48px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "message-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 22s linear infinite",
        "pulse-dot": "pulse-dot 2.4s ease-out infinite",
        "sheet-up": "sheet-up 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.25s ease-out both",
        "message-in": "message-in 0.32s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
