// ============================================================
// FILE: Navbar.jsx
// KAAM: Fixed top navigation — modern cyan+violet color scheme
// ============================================================

import { useState } from "react";

const NAV_LINKS = [
  { label: "About",        href: "#about" },
  { label: "Services",     href: "#services" },
  { label: "Portfolio",    href: "#portfolio" },
  { label: "Team",         href: "#team" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact",      href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    // fixed → scroll pe bhi upar rahega
    // backdrop-blur-md → glassmorphism effect
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-[#070711]/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Brand Logo — gradient text */}
        <a href="#hero" className="text-xl font-extrabold tracking-widest uppercase">
          <span className="bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent">
            NexaForge
          </span>
          <span className="text-white/60">Studio</span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex gap-8 text-sm font-medium text-white/50 tracking-wide">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-[#00F5FF] transition-colors duration-300">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button — gradient */}
        <a
          href="#contact"
          className="hidden md:inline-block bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] text-white text-sm font-bold px-5 py-2 rounded-full hover:scale-105 transition-transform duration-300"
        >
          Hire Us
        </a>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white focus:outline-none">
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#070711]/95 px-6 pb-6 pt-2 flex flex-col gap-4 text-white/70 text-sm border-t border-white/5">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="hover:text-[#00F5FF] transition-colors">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] text-white font-bold text-center py-2 rounded-full">
            Hire Us
          </a>
        </div>
      )}
    </nav>
  );
}
