import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        beet: { DEFAULT: "#5A1428", deep: "#3E0C1B" },
        marigold: { DEFAULT: "#F4A300", dark: "#B37400" },
        rose: { tint: "#F8E7EA" },
        pistachio: { tint: "#E3ECD2" },
        ink: "#2B1A1F",
        mute: "#6B5A5F",
      },
      fontFamily: {
        display: ['"Yeseva One"', "Georgia", "serif"],
        body: ["Hind", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
