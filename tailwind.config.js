/** @type {import('tailwindcss').Config} */
// Zieon Metering: industrial corporate in black and white. Black is the
// accent: buttons, rules and active states. Square corners throughout.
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
        navy: { DEFAULT: "#0A0A0A", 2: "#141414", 3: "#262626" }, // the dark surface (black)
        ink: { DEFAULT: "#0A0A0A", 2: "#2B2B2B", 3: "#5C5C5C", 4: "#8C8C8C", line: "#E2E2E2" },
        mist: "#F5F5F5",
        // Zenerlink's own brand, used only where Zenerlink is shown
        zener: { gold: "#C8823A", black: "#050505", panel: "#17110A" },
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
