import type { Config } from "tailwindcss"

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      colors: {
        medical: {
          teal: "#0097a9",
          "dark-navy": "rgb(31 43 58)",
          "soft-pink": "rgb(249 115 22)",
          primary: "#0097a9",
          "primary-light": "#00b4cc",
        },
      },
      borderRadius: {
        "3xl": "1.875rem",
      },
      boxShadow: {
        medical: "0 10px 30px rgba(0, 0, 0, 0.1)",
      },
    },
  },
  plugins: [],
} satisfies Config
