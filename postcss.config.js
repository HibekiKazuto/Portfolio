// ============================================================
// FILE: postcss.config.js
// PURPOSE: PostCSS config — Tailwind aur Autoprefixer plugins
// tailwindcss → Tailwind CSS process karta hai
// autoprefixer → vendor prefixes automatically add karta hai
// ============================================================

export default {
  plugins: {
    tailwindcss: {},   // Tailwind classes ko actual CSS mein convert karta hai
    autoprefixer: {},  // browser compatibility ke liye prefixes add karta hai
  },
}
