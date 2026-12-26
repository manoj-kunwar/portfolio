/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F3F0E8",
          2: "#ECE8DD",
          3: "#DFD9CB",
        },
        surface: "#FCFBF8",
        ink: {
          DEFAULT: "#0B0D0C",
          2: "#131614",
          3: "#1E221F",
        },
        accent: {
          DEFAULT: "#C9F24D",
          deep: "#4A6B0A",
          soft: "#ECF8CE",
          light: "#E2FA9C",
        },
        muted: "#5B5A53",
        faint: "#69655C",
        line: "#DDD7CB",
      },
      fontFamily: {
        sans: ['"Geist Variable"', "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "Cambria", "serif"],
        mono: ['"Geist Mono Variable"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,13,12,0.04), 0 14px 34px -18px rgba(11,13,12,0.18)",
        lift: "0 34px 80px -30px rgba(11,13,12,0.45)",
        dock: "0 20px 45px -14px rgba(11,13,12,0.55)",
        sheet: "0 -24px 80px -20px rgba(11,13,12,0.45)",
        badge: "0 10px 24px -10px rgba(11,13,12,0.5)",
        glow: "0 0 90px -24px rgba(201,242,77,0.55)",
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
          "0%": { boxShadow: "0 0 0 0 rgba(34,197,94,0.5)" },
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
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-7px)" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 24s linear infinite",
        "pulse-dot": "pulse-dot 2.4s ease-out infinite",
        "sheet-up": "sheet-up 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.25s ease-out both",
        "message-in": "message-in 0.32s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
