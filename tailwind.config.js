/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Google Sans'", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        panel: {
          bg: "#1e1f20",
          surface: "#2d2e2f",
          border: "#3c3c3c",
          accent: "#4f9df7",
          "accent-hover": "#6aadff",
          text: "#e8eaed",
          muted: "#9aa0a6",
        },
      },
      animation: {
        "slide-in": "slideIn 0.35s cubic-bezier(0.4, 0, 0.2, 1) forwards",
        "slide-out": "slideOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards",
        "fade-in": "fadeIn 0.2s ease forwards",
        "typing": "typing 1.2s ease infinite",
        "bounce-dot": "bounceDot 1.2s ease infinite",
      },
      keyframes: {
        slideIn: {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        slideOut: {
          "0%": { transform: "translateX(0)", opacity: "1" },
          "100%": { transform: "translateX(100%)", opacity: "0" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        bounceDot: {
          "0%, 80%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "40%": { transform: "translateY(-6px)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
