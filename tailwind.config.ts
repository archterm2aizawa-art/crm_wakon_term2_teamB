import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#A100FF",
          light: "#EFE2FF",
          dark: "#6D1FB9",
        },
        surface: {
          base: "#FFFFFF",
          muted: "#F6EFFF",
          purple: "#FAF5FF",
          paper: "#FAF8FC",
          stage: "#ECE5F4",
        },
        line: "#E6DFF0",
        ink: "#1D1E24",
        muted: "#7B7486",
      },
      fontFamily: {
        serif: ["Georgia", "Yu Mincho", "游明朝", "Hiragino Mincho ProN", "serif"],
      },
      boxShadow: {
        fab: "0 18px 35px rgba(95, 34, 160, 0.28)",
        card: "0 30px 80px rgba(48, 26, 78, 0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;
