// ============================================================
// FILE: Footer.jsx
// KAAM: Footer — gradient brand naam + new colors
// ============================================================

const FOOTER_LINKS = ["About", "Services", "Portfolio", "Team", "Testimonials", "Contact"];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5 bg-[#040408] py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#hero" className="text-base font-extrabold tracking-widest uppercase">
          <span className="bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent">NexaForge</span>
          <span className="text-white/30">Studio</span>
        </a>
        <nav className="flex flex-wrap gap-6 justify-center">
          {FOOTER_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-xs text-white/30 hover:text-[#00F5FF] transition-colors duration-300 tracking-wide uppercase">{link}</a>
          ))}
        </nav>
        <p className="text-xs text-white/20 tracking-wide">© {year} NexaForge Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}
