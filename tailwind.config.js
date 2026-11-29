/** @type {import('tailwindcss').Config} */
// Zieon Metering design tokens: a pure white, Apple-quiet palette with one
// accent, Energy Green, taken from the product renders' status light.
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2.5rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      fontFamily: {
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"SF Pro Text"', '"Segoe UI"', "Roboto", "sans-serif"],
        display: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"SF Pro Display"', '"Segoe UI"', "sans-serif"],
      },
      colors: {
        ink: {
          DEFAULT: "#1D1D1F", // text
          2: "#424245",
          3: "#6E6E73", // secondary text (4.6:1 on white)
          4: "#86868B",
          line: "#D2D2D7",
        },
        mist: "#F5F5F7", // the one alternate surface
        navy: "#0B1524",
        green: {
          DEFAULT: "#00B876", // Energy Green: glows, dots, fills
          ink: "#00805A", // green text and links on white (5.0:1)
          soft: "#E6F8F1",
        },
      },
      letterSpacing: { tightest: "-0.035em", tighter: "-0.025em" },
      keyframes: {
        "flow": { to: { strokeDashoffset: "-24" } },
        "pulse-dot": { "0%,100%": { opacity: "0.35" }, "50%": { opacity: "1" } },
      },
      animation: {
        flow: "flow 1.6s linear infinite",
        "pulse-dot": "pulse-dot 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
