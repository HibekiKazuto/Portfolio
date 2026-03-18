// ============================================================
// FILE: Testimonials.jsx
// KAAM: Client reviews — new color theme + real photos
// ============================================================

const TESTIMONIALS = [
  { name: "Sarah Mitchell", role: "CEO, BrightWave Agency",    review: "NexaForge Studio delivered our entire brand revamp in 3 weeks. Conversion rate went up by 40% after launch!",           rating: 5, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" },
  { name: "James Okafor",   role: "Founder, TechNest SaaS",    review: "The team understood our vision immediately. Built our dashboard from scratch with perfect attention to detail.",          rating: 5, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
  { name: "Priya Sharma",   role: "Marketing Lead, LuxeHome",  review: "Working with NexaForge was seamless. They communicate clearly, hit every deadline, exceeded expectations.",                rating: 5, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80" },
  { name: "Carlos Rivera",  role: "E-commerce Owner",           review: "My store looks incredible now. Sales have doubled since the redesign. Best investment I've made for my business.",       rating: 5, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80" },
  { name: "Emma Thornton",  role: "Creative Director, Artly",  review: "They nailed the aesthetic I had in mind. The animations, color palette, typography — all perfect. 10/10.",               rating: 5, avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80" },
  { name: "David Kim",      role: "CTO, BuildFast Inc.",        review: "Clean code, great docs, and on-time delivery. These guys are pros. Already planning our next project with them.",        rating: 5, avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4 bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent">Kind Words</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">Client Testimonials</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 hover:border-[#00F5FF]/20 transition-colors duration-300 flex flex-col gap-4">
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-[#00F5FF] text-sm">★</span>
                ))}
              </div>
              {/* Quote */}
              <p className="text-white/70 text-sm leading-relaxed italic flex-1">"{t.review}"</p>
              {/* Avatar */}
              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover shrink-0 border border-white/10" />
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
