// ============================================================
// FILE: Services.jsx
// KAAM: Services section — modern cyan+violet theme
// ============================================================

const SERVICES = [
  { icon: "🎨", title: "UI/UX Design",               description: "Beautiful, user-centric interfaces designed in Figma. From wireframes to pixel-perfect handoffs.",        tags: ["Figma", "Prototyping", "Research"],        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80" },
  { icon: "💻", title: "Web Development",             description: "Fast, responsive websites and web apps built with React, Next.js, and modern tools.",                      tags: ["React", "Next.js", "Tailwind"],            image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=400&q=80" },
  { icon: "🔧", title: "Full-Stack Apps",             description: "End-to-end solutions with robust backends — REST APIs, databases, auth and more.",                        tags: ["Node.js", "MongoDB", "Express"],           image: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=400&q=80" },
  { icon: "📱", title: "Mobile-First Design",         description: "Every project we build is optimized for mobile screens first, then desktop.",                            tags: ["Responsive", "PWA", "Performance"],       image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80" },
  { icon: "🚀", title: "Performance Optimization",   description: "Speed audits and optimizations to make your site lightning fast and SEO-ready.",                          tags: ["Lighthouse", "SEO", "Core Web Vitals"],   image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80" },
  { icon: "🛒", title: "E-Commerce",                 description: "Custom online stores with seamless payment integration and inventory management.",                        tags: ["Shopify", "Stripe", "WooCommerce"],       image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80" },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4 bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent">What We Do</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">Our Services</h2>
          <p className="text-white/40 mt-4 max-w-md mx-auto text-sm leading-relaxed">Everything you need to launch and grow your digital product — under one roof.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <div key={service.title} className="group bg-white/[0.03] border border-white/10 hover:border-[#00F5FF]/30 rounded-2xl overflow-hidden transition-all duration-300">
              <div className="h-40 overflow-hidden relative">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70" />
                <div className="absolute inset-0 bg-[#070711]/50" />
       
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-white group-hover:text-[#00F5FF] transition-colors duration-300 mb-3">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="text-xs text-white/40 bg-white/5 px-3 py-1 rounded-full border border-white/10">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
