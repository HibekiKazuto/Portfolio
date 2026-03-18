// ============================================================
// FILE: tailwind.config.js
// PURPOSE: Tailwind CSS configuration
// content → kahan Tailwind classes use ho rahi hain scan karo
// ============================================================

/** @type {import('tailwindcss').Config} */
export default {
  // content → Tailwind in files mein classes scan karta hai
  // unused classes automatically remove ho jati hain production mein
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // custom font family add ki
      fontFamily: {
        sans: ['Syne', 'sans-serif'],
      },
      // custom brand color
      colors: {
        brand: '#E2FF04',
      },
    },
  },
  plugins: [],
}
