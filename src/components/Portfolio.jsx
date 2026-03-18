// ============================================================
// FILE: Portfolio.jsx
// KAAM: Portfolio section — real images + new color theme
// ============================================================

import { useState } from "react";

const CATEGORIES = ["All", "Web App", "Landing Page", "E-Commerce", "Design"];

const PROJECTS = [
  { title: "FinTrack Dashboard",  category: "Web App",      description: "Personal finance tracker with real-time analytics.",         tech: ["React", "Node.js", "MongoDB"],   image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" },
  { title: "LuxeStay Booking",    category: "Landing Page", description: "Premium hotel booking landing page with 3D previews.",       tech: ["Next.js", "Tailwind", "Framer"],  image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80" },
  { title: "GreenMart Store",     category: "E-Commerce",   description: "Organic products ecommerce with Stripe payments.",           tech: ["React", "Stripe", "Express"],     image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80" },
  { title: "CreativeFlow SaaS",   category: "Web App",      description: "Project management tool for creative agencies.",             tech: ["Next.js", "Prisma", "tRPC"],      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80" },
  { title: "ArtPortal Gallery",   category: "Design",       description: "Digital art marketplace with artist profiles.",              tech: ["React", "Firebase", "Tailwind"],  image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&q=80" },
  { title: "LaunchPad Agency",    category: "Landing Page", description: "High-converting marketing agency landing page.",             tech: ["React", "GSAP", "Tailwind"],      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80" },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filtered = activeFilter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4 bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent">Our Work</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">Selected Projects</h2>
        </div>
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === cat ? "bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] text-white" : "bg-white/5 text-white/50 hover:text-white border border-white/10"}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div key={project.title} className="group relative bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden hover:border-[#00F5FF]/30 transition-all duration-500">
              <div className="aspect-video overflow-hidden relative">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <button className="bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] text-white text-xs font-bold px-5 py-2 rounded-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    View Project →
                  </button>
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs font-bold bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent tracking-widest uppercase">{project.category}</span>
                <h3 className="text-white font-bold text-lg mt-1 mb-2">{project.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => <span key={t} className="text-xs text-white/30 bg-white/5 px-2 py-1 rounded-md">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
