/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#D92525",
          dark: "#B71C1C",
        },
        secondary: {
          DEFAULT: "#15133C",
          dark: "#0F0D2E",
        },
        accent: {
          DEFAULT: "#F8FAFC",
          dark: "#F1F5F9",
        },
        background: "#F8FAFC",
        text: {
          DEFAULT: "#15133C",
          light: "#475569",
        }
      },
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
