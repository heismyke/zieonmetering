/** @type {import('tailwindcss').Config} */
// Zieon Metering: industrial corporate. White and deep navy, graphite text,
// one Energy Green accent for actions. Square corners throughout.
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2.5rem" },
      screens: { "2xl": "1320px" },
    },
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', "system-ui", "-apple-system", '"Segoe UI"', "Roboto", "sans-serif"],
        display: ['"IBM Plex Sans"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
      },
      colors: {
        navy: { DEFAULT: "#0B1524", 2: "#13213A", 3: "#1C2D4A" },
        graphite: "#303640",
        ink: { DEFAULT: "#0B1524", 2: "#303640", 3: "#5B6472", 4: "#8A93A0", line: "#DDE2E8" },
        mist: "#F4F6F8",
        green: { DEFAULT: "#00B876", ink: "#00805A", soft: "#E6F7F0", dark: "#009663" },
      },
      borderRadius: { DEFAULT: "2px", sm: "2px", md: "3px", lg: "4px" },
      keyframes: {
        flow: { to: { strokeDashoffset: "-24" } },
      },
      animation: { flow: "flow 1.6s linear infinite" },
    },
  },
  plugins: [],
};
