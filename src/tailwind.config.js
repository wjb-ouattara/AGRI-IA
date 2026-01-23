/** @type {import('tailwindcss').Config} */
import scrollbar from 'tailwind-scrollbar';
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary : "#00acb4",
          secondary : "#058187"
        },
        fontFamily: {
          sans: ["Inter", "sans-serif"], 
        },
        boxShadow: {
          soft: "0px 4px 6px rgba(0, 0, 0, 0.1)",
        },
      },
    },
    plugins: [
     scrollbar
    ],
  };
  