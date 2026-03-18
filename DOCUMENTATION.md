# PixelForge Studio — Project Documentation
## React Vite + Tailwind CSS | Freelancer Portfolio

---

## 📁 Project Structure (Folder Structure)

```
portfolio/
├── index.html                    → HTML entry point hai
├── package.json                  → dependencies aur scripts hain yahan
├── vite.config.js                → Vite build configuration
├── tailwind.config.js            → Tailwind CSS configuration
├── postcss.config.js             → PostCSS plugins config
└── src/
    ├── main.jsx                  → React DOM mount point
    ├── App.jsx                   → Root component — sab sections yahan hain
    ├── index.css                 → Global styles + animations
    └── components/
        ├── Navbar.jsx            → Fixed navigation bar
        ├── Hero.jsx              → Landing/hero section
        ├── About.jsx             → Team ka intro section
        ├── Services.jsx          → Services ki grid
        ├── Portfolio.jsx         → Kaam ka showcase
        ├── Testimonials.jsx      → Client reviews
        ├── Contact.jsx           → Contact form
        └── Footer.jsx            → Page footer
```

---

## 🎨 Design System (Color aur Font)

| Token | Value | Use |
|-------|-------|-----|
| Brand Yellow | `#E2FF04` | CTAs, headings, accents ke liye |
| Background | `#0A0A0A` | Page ka background |
| Card BG | `bg-white/[0.03]` | Subtle card surfaces |
| Muted Text | `text-white/40` | Secondary/body text |
| Border | `border-white/10` | Subtle card borders |
| Font | Syne (Google Fonts) | Poore project ki font |

---

## 📄 File-by-File Documentation (Har File ki Detail)

---

### 1. `index.html`
**Kaam:** Vite ka HTML shell hai — React app yahan inject hoti hai.

| Line | Code | Kaam |
|------|------|------|
| 1 | `<!doctype html>` | HTML5 doctype declaration |
| 6 | `<meta charset="UTF-8">` | Character encoding set karta hai |
| 7 | `<meta name="viewport"...>` | Mobile responsive viewport |
| 9 | `<title>PixelForge Studio...</title>` | Browser tab ka title |
| 10 | `<meta name="description"...>` | SEO meta description |
| 13 | `<div id="root"></div>` | React app yahan mount hoti hai |
| 14 | `<script type="module" src="/src/main.jsx">` | Vite ka React entry point load karta hai |

---

### 2. `src/main.jsx`
**Kaam:** React app ka entry point hai — DOM pe mount karta hai.

| Line | Code | Kaam |
|------|------|------|
| 1 | `import { StrictMode }` | Dev mein warnings detect karta hai |
| 2 | `import { createRoot }` | React 18 ka naya root API |
| 3 | `import "./index.css"` | Global styles load karta hai |
| 4 | `import App` | Root App component import |
| 7 | `createRoot(document.getElementById("root"))` | #root div pe React attach hoti hai |
| 8 | `.render(<StrictMode><App /></StrictMode>)` | App ko StrictMode mein render karta hai |

---

### 3. `src/App.jsx`
**Kaam:** Root component hai — sabhi sections ko sequence mein render karta hai.

| Line | Code | Kaam |
|------|------|------|
| 1–8 | `import` statements | Sabhi 8 section components import kiye |
| 11 | `bg-[#0A0A0A] text-white font-sans scroll-smooth` | Dark bg, white text, smooth scroll |
| 14 | `<Navbar />` | Fixed top navigation render karta hai |
| 17 | `<Hero />` | Landing section render hota hai |
| 20 | `<About />` | Team intro section |
| 23 | `<Services />` | Services grid section |
| 26 | `<Portfolio />` | Kaam ka showcase |
| 29 | `<Testimonials />` | Client reviews |
| 32 | `<Contact />` | Contact form |
| 35 | `<Footer />` | Page footer |

---

### 4. `src/index.css`
**Kaam:** Global CSS — Tailwind directives, fonts, variables, animations.

| Line | Code | Kaam |
|------|------|------|
| 14–16 | `@tailwind base/components/utilities` | Tailwind ke 3 core layers inject hote hain |
| 19 | `@import url('fonts.googleapis.com...')` | Syne font Google se load hoti hai |
| 23–27 | `:root { --brand-yellow... }` | CSS custom properties — global color variables |
| 31 | `scroll-behavior: smooth` | Anchor click pe smooth scroll hoga |
| 34 | `font-family: 'Syne', sans-serif` | Global font set ki |
| 37 | `-webkit-font-smoothing: antialiased` | Font smoothly render hogi |
| 41–47 | `::-webkit-scrollbar` styles | Dark theme custom scrollbar |
| 51–58 | `@keyframes fadeInUp` | Slide-up fade animation define ki |
| 61 | `.animate-fadeInUp` | Animation use karne ki utility class |
| 64–66 | `.delay-100/200/300` | Stagger delay classes — ek ek karke animate karne ke liye |

---

### 5. `src/components/Navbar.jsx`
**Kaam:** Fixed top navigation — logo, links, mobile hamburger menu.

| Line | Class / Code | Kaam |
|------|-------------|------|
| 9–13 | `NAV_LINKS` array | Navigation links ka data — easily editable |
| 17 | `useState(false)` | Mobile menu open/close state |
| 22 | `fixed top-0 w-full z-50` | Scroll pe bhi page ke upar visible rahta hai |
| 22 | `backdrop-blur-md bg-black/40` | Glassmorphism effect — blurred background |
| 22 | `border-b border-white/10` | Neeche subtle separator line |
| 27 | `text-[#E2FF04]` | Brand yellow color logo ke liye |
| 30 | `hidden md:flex` | Desktop links — mobile pe hidden, md+ pe visible |
| 36 | `hover:text-[#E2FF04] transition-colors` | Hover pe yellow color smooth transition ke saath |
| 41 | `hidden md:inline-block` | CTA button sirf desktop pe dikhta hai |
| 43 | `bg-[#E2FF04] text-black` | Filled yellow CTA button |
| 43 | `hover:scale-105 transition-transform` | Button hover pe thoda bada ho jaata hai |
| 48 | `md:hidden` | Hamburger sirf mobile pe dikhta hai |
| 56–60 | `rotate-45`, `opacity-0`, `-rotate-45` | Hamburger X mein convert hota hai |
| 65 | `{menuOpen && ...}` | Conditional mobile dropdown render |

---

### 6. `src/components/Hero.jsx`
**Kaam:** Full-screen landing section — tagline, CTA buttons, stats.

| Line | Class / Code | Kaam |
|------|-------------|------|
| 17 | `min-h-screen` | Section poori screen height leti hai |
| 17 | `flex items-center justify-center` | Content vertically + horizontally center |
| 17 | `overflow-hidden` | Decorative blobs clip hote hain |
| 20–21 | `absolute` blob divs | Background glow/blur decorative elements |
| 20 | `blur-[120px]` | Bahut zyada blur se soft glow effect |
| 20 | `pointer-events-none` | Yeh elements click capture nahi karte |
| 28 | `bg-white/5 backdrop-blur-sm border border-white/10` | Glassmorphism badge pill |
| 30 | `animate-pulse` | Pulsing green dot — available hoon dikhata hai |
| 36 | `text-6xl md:text-8xl` | Responsive display heading size |
| 36 | `font-black leading-none` | Heaviest weight + tight line height |
| 38 | `text-white/30` | Faded third line — visual hierarchy ke liye |
| 44 | `text-white/50` | Muted subtitle text |
| 51 | `bg-[#E2FF04] text-black` | Primary CTA filled button |
| 55 | `border border-white/20 hover:border-[#E2FF04]` | Secondary CTA outline button |
| 62 | `grid grid-cols-3 divide-x divide-white/10` | 3-column stats row dividers ke saath |
| 62 | `border border-white/10 rounded-2xl overflow-hidden` | Stats container card |

---

### 7. `src/components/About.jsx`
**Kaam:** Team ka intro — text, skills grid, experience numbers.

| Line | Class / Code | Kaam |
|------|-------------|------|
| 10–17 | `SKILLS` array | Skills list — easily editable |
| 22 | `py-24 px-6` | Section padding — 96px top/bottom, 24px sides |
| 28 | `text-[#E2FF04] tracking-[0.3em] uppercase` | Section label ka style |
| 31 | `grid md:grid-cols-2 gap-16` | 2-column layout wide gap ke saath |
| 39 | `text-4xl md:text-5xl font-black` | Large responsive heading |
| 44 | `text-white/60 leading-relaxed` | Readable body text color + spacing |
| 51 | `border-l-4 border-[#E2FF04] pl-4` | Left yellow border quote styling |
| 57 | `bg-white/[0.03] border border-white/10 rounded-2xl p-8` | Right column ka card |
| 64 | `grid grid-cols-2 gap-3` | 2-column skills badge grid |
| 67 | `hover:border-[#E2FF04]/50 transition-colors` | Badge border highlight hover pe |
| 75 | `flex gap-4` | Experience numbers ka row |
| 77 | `bg-[#E2FF04]/10 rounded-xl` | Yellow tinted stat box |

---

### 8. `src/components/Services.jsx`
**Kaam:** 6 services ek responsive grid mein hover effects ke saath.

| Line | Class / Code | Kaam |
|------|-------------|------|
| 10–45 | `SERVICES` array | Services ka data — icon, title, description, tags |
| 50 | `bg-white/[0.02]` | Section ka slightly alag background |
| 71 | `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3` | Responsive: 1 → 2 → 3 columns |
| 71 | `gap-6` | Cards ke beech 24px gap |
| 75 | `group` | Parent hover state children ke liye enable karta hai |
| 75 | `hover:border-[#E2FF04]/50 transition-all duration-300` | Card hover pe yellow border |
| 79 | `text-4xl mb-4` | Bada service icon |
| 83 | `group-hover:text-[#E2FF04] transition-colors` | Card hover pe title yellow ho jaata hai |
| 87 | `text-white/50 text-sm leading-relaxed` | Muted description text |
| 92 | `flex flex-wrap gap-2` | Tags wrap hote hain agar jagah na ho |
| 95 | `text-xs text-white/40 bg-white/5 rounded-full` | Tag pill ka style |

---

### 9. `src/components/Portfolio.jsx`
**Kaam:** Filterable project cards hover overlay effect ke saath.

| Line | Class / Code | Kaam |
|------|-------------|------|
| 10 | `CATEGORIES` array | Filter button options |
| 14–53 | `PROJECTS` array | Projects ka data gradient colors ke saath |
| 56 | `useState("All")` | Active filter category ka state |
| 59–62 | `filteredProjects` logic | Category ke hisaab se projects filter hote hain |
| 76 | `flex flex-wrap gap-3 justify-center` | Filter buttons ki row |
| 80 | `bg-[#E2FF04] text-black` | Active filter ka yellow style |
| 80 | `bg-white/5 text-white/50 border border-white/10` | Inactive filter ka style |
| 87 | `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6` | Responsive project grid |
| 91 | `group relative overflow-hidden` | Card hover setup |
| 96 | `aspect-video` | 16:9 ratio project image area |
| 96 | `bg-gradient-to-br ${project.color}` | Har project ka alag dynamic gradient |
| 103 | `opacity-0 group-hover:opacity-100` | Overlay card hover pe fade in hota hai |
| 103 | `absolute inset-0 bg-black/60` | Dark overlay image cover karta hai |
| 105 | `translate-y-4 group-hover:translate-y-0` | Button hover pe upar slide hota hai |
| 110 | `text-[#E2FF04] text-xs font-bold tracking-widest` | Category badge ka style |

---

### 10. `src/components/Testimonials.jsx`
**Kaam:** 6 client reviews card grid mein.

| Line | Class / Code | Kaam |
|------|-------------|------|
| 10–42 | `TESTIMONIALS` array | Review data — naam, role, rating, avatar initials |
| 46 | `bg-white/[0.02]` | Alag section background |
| 63 | `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6` | Responsive review grid |
| 67 | `hover:border-white/20 transition-colors` | Cards pe subtle hover |
| 67 | `flex flex-col gap-4` | Card content vertically stacked |
| 70 | `flex gap-1` | Star rating icons ek row mein |
| 72 | `text-[#E2FF04] text-sm` | Yellow star color |
| 77 | `italic flex-1` | Quote styling + avatar neeche push hota hai |
| 82 | `flex items-center gap-3 pt-2 border-t border-white/5` | Avatar row top separator ke saath |
| 84 | `${t.avatarBg} rounded-full w-10 h-10` | Colored circular avatar |
| 84 | `shrink-0` | Text wrap pe bhi avatar size nahi badlega |

---

### 11. `src/components/Contact.jsx`
**Kaam:** Contact form validation ke saath + contact info sidebar.

| Line | Class / Code | Kaam |
|------|-------------|------|
| 14–18 | `CONTACT_INFO` array | Email, location, response time data |
| 22 | `useState({ name, email, message })` | Controlled form inputs ka state |
| 23 | `useState(false)` — submitted | Form submit ho gaya kya |
| 24 | `useState(false)` — loading | Submit ho raha hai ka state |
| 27 | `handleChange` function | Input change pe form state update hoti hai |
| 31–34 | `handleSubmit` function | Form submit + simulated API delay |
| 50 | `grid md:grid-cols-2 gap-12` | Form left, info right layout |
| 55–65 | success state JSX | Submit ke baad thank you message |
| 70 | `bg-white/[0.05] border border-white/10` | Input field background + border |
| 70 | `focus:border-[#E2FF04] focus:outline-none` | Focus pe yellow border |
| 70 | `placeholder:text-white/30` | Muted placeholder text |
| 85 | `resize-none` | Textarea resize disable hai |
| 92 | `disabled:opacity-60 disabled:cursor-not-allowed` | Loading mein disabled state |
| 100 | `w-12 h-12 bg-[#E2FF04]/10 rounded-xl` | Contact info icon box |

---

### 12. `src/components/Footer.jsx`
**Kaam:** Simple footer — brand, nav links, copyright.

| Line | Class / Code | Kaam |
|------|-------------|------|
| 8 | `FOOTER_LINKS` array | Footer navigation links |
| 12 | `new Date().getFullYear()` | Dynamic copyright year — auto update hoga |
| 14 | `border-t border-white/10 bg-black py-10` | Footer separator + dark bg |
| 17 | `flex flex-col md:flex-row items-center justify-between` | Mobile pe stack, desktop pe row |
| 20 | `text-[#E2FF04]` | Brand naam yellow mein |
| 26 | `flex flex-wrap gap-6 justify-center` | Nav links row, mobile pe wrap |
| 29 | `text-xs text-white/30 hover:text-[#E2FF04]` | Muted links, hover pe yellow |
| 35 | `text-xs text-white/20` | Bahut faded copyright text |

---

## ⚙️ Configuration Files (Config Files)

### `vite.config.js`
| Line | Kaam |
|------|------|
| 1 | `import { defineConfig }` — Vite config helper import |
| 2 | `import react` — React plugin JSX + HMR ke liye |
| 5 | `plugins: [react()]` — Plugin activate hota hai |

### `tailwind.config.js`
| Line | Kaam |
|------|------|
| 4 | `content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"]` — Class scanning paths |
| 8 | `fontFamily: { sans: ['Syne'] }` — Custom default font |
| 11 | `colors: { brand: '#E2FF04' }` — Brand color token |

### `postcss.config.js`
| Line | Kaam |
|------|------|
| 5 | `tailwindcss: {}` — Tailwind CSS process karta hai |
| 6 | `autoprefixer: {}` — Browser compatibility prefixes add karta hai |

---

## 🚀 Project Kaise Chalayein

```bash
# 1. Dependencies install karo
npm install

# 2. Dev server start karo
npm run dev

# 3. Browser mein kholo
# http://localhost:5173
```

## 🏗️ Production Build

```bash
npm run build    # dist/ folder mein build hoga
npm run preview  # production build preview karo
```

---

## 📦 Dependencies (Packages)

| Package | Version | Kaam |
|---------|---------|------|
| react | ^18.3.1 | Core React library |
| react-dom | ^18.3.1 | React DOM rendering |
| vite | ^6.0.5 | Build tool + dev server |
| @vitejs/plugin-react | ^4.3.4 | React JSX + HMR support |
| tailwindcss | ^3.4.17 | Utility-first CSS framework |
| autoprefixer | ^10.4.21 | CSS vendor prefixes |
| postcss | ^8.4.49 | CSS processing pipeline |

---

## 🎯 Key Features (Khaas Features)

1. **Fully Responsive** — Mobile first design, sabhi screen sizes pe kaam karta hai
2. **Dark Theme** — Professional dark aesthetic neon yellow accents ke saath
3. **Interactive Filter** — Portfolio section mein category filter kaam karta hai
4. **Animated Hover Effects** — Cards, buttons, images sab pe smooth animations hain
5. **Glassmorphism Navbar** — Scroll pe blur backdrop wali navbar
6. **Contact Form** — Controlled form loading aur success state ke saath
7. **Custom Scrollbar** — Brand ke yellow color ki scrollbar
8. **Syne Font** — Unique display font professional look ke liye
9. **Component-based** — Har section alag component mein hai, easily editable
10. **Well Commented** — Har file mein purpose aur class explanations hain

---

*PixelForge Studio Portfolio ke liye documentation — React Vite + Tailwind CSS*
