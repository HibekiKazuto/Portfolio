// ============================================================
// FILE: About.jsx
// KAAM: About section — team intro + workspace images
// ============================================================

const SKILLS = [
  "React / Next.js", "Node.js / Express",
  "Tailwind CSS",    "UI/UX Design",
  "MongoDB",         "Figma",
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Section Label */}
        <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4 bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent">
          Who We Are
        </p>

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT — text */}
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              We turn ideas into
              <span className="bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent"> digital reality</span>
            </h2>

            <p className="text-white/60 leading-relaxed mb-4">
              NexaForge Studio is a team of passionate developers and designers
              who believe great design and solid code go hand in hand. We've
              helped 120+ clients across the globe build their digital presence.
            </p>
            <p className="text-white/60 leading-relaxed mb-8">
              From sleek landing pages to complex web applications — we bring
              vision, clarity, and craftsmanship to every project we take on.
            </p>

            {/* Quote */}
            <div className="border-l-4 border-[#00F5FF] pl-4 mb-8">
              <p className="text-white/80 italic text-sm leading-relaxed">
                "We don't just build websites. We build experiences that convert visitors into customers."
              </p>
              <p className="text-[#00F5FF] text-xs font-bold mt-2 tracking-wide">— NexaForge Studio</p>
            </div>

            {/* Skills */}
            <div className="grid grid-cols-3 gap-3">
              {SKILLS.map((skill) => (
                <div key={skill}
                  className="bg-white/5 border border-white/10 hover:border-[#00F5FF]/50 transition-colors duration-300 rounded-xl px-3 py-2 text-xs text-white/70 font-medium text-center">
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — images */}
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden aspect-video relative">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" alt="Team working" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[#070711]/30" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden aspect-square">
                <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400&q=80" alt="Design" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="rounded-xl overflow-hidden aspect-square relative">
                <img src="https://images.unsplash.com/photo-1559028012-481c04fa702d?w=400&q=80" alt="Code" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <div className="absolute bottom-3 right-3 bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] text-white rounded-xl px-3 py-2 text-center">
                  <p className="text-xl font-black leading-none">5+</p>
                  <p className="text-xs font-bold">Years</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
