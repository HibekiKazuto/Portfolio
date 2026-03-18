// ============================================================
// FILE: Hero.jsx
// KAAM: Landing section — modern cyan+violet gradient theme
// ============================================================

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">

      {/* Background hero image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80')` }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#070711]/85" />

      {/* Glow blobs — decorative */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#00F5FF]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#7C3AED]/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#00F5FF] animate-pulse" />
          <span className="text-xs text-white/60 tracking-widest uppercase">Available for work</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tight mb-6">
          <span className="text-white">Creative</span>
          <br />
          {/* gradient text — cyan se violet */}
          <span className="bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent">
            Freelancers
          </span>
          <br />
          <span className="text-white/20">& Designers</span>
        </h1>

        <p className="text-white/50 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          We craft high-converting digital experiences — from landing pages
          to full-stack web apps. Based globally, serving everyone.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#portfolio"
            className="bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] text-white font-bold text-sm px-8 py-3 rounded-full hover:scale-105 transition-transform duration-300 tracking-wide uppercase">
            View Our Work
          </a>
          <a href="#contact"
            className="border border-white/20 text-white/60 text-sm px-8 py-3 rounded-full hover:border-[#00F5FF] hover:text-[#00F5FF] transition-all duration-300 tracking-wide uppercase">
            Let's Talk
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 divide-x divide-white/10 border border-white/10 rounded-2xl overflow-hidden max-w-lg mx-auto backdrop-blur-sm bg-white/[0.03]">
          {[
            { number: "120+", label: "Projects Done" },
            { number: "98%",  label: "Client Satisfaction" },
            { number: "5★",   label: "Average Rating" },
          ].map((stat) => (
            <div key={stat.label} className="py-5 px-4 text-center">
              {/* gradient number */}
              <p className="text-2xl font-black bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent">
                {stat.number}
              </p>
              <p className="text-xs text-white/40 mt-1 tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
