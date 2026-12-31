import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F4EE",
        paper: "#FBF9F5",
        ink: "#1C1B19",
        muted: "#6B675F",
        rule: "#D9D4C9",
        accent: "#1D4F91",
      },
      fontFamily: {
        serif: ['"Newsreader Variable"', "Georgia", "serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { page: "1200px" },
    },
  },
  plugins: [],
};

export default config;
