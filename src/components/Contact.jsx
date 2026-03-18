// ============================================================
// FILE: Contact.jsx
// KAAM: Contact form — new color theme
// ============================================================

import { useState } from "react";

const CONTACT_INFO = [
  { icon: "📧", label: "Email",    value: "harshagracity@gmail.com" },
  { icon: "📍", label: "Location", value: "Remote — Worldwide" },
  { icon: "⏰", label: "Response", value: "Within 24 hours" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4 bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] bg-clip-text text-transparent">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">Let's Work Together</h2>
          <p className="text-white/40 mt-4 text-sm max-w-md mx-auto">Have a project in mind? We'd love to hear about it.</p>
        </div>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 max-w-6xl mx-auto">

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="bg-[#00F5FF]/5 border border-[#00F5FF]/20 rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center">
                <p className="text-5xl mb-4">🎉</p>
                <h3 className="text-white font-bold text-xl mb-2">Message Sent!</h3>
                <p className="text-white/50 text-sm">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required
                    className="w-full bg-white/[0.05] border border-white/10 focus:border-[#00F5FF] focus:outline-none rounded-xl px-5 py-3 text-white text-sm placeholder:text-white/30 transition-colors duration-300" />
                  <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required
                    className="w-full bg-white/[0.05] border border-white/10 focus:border-[#00F5FF] focus:outline-none rounded-xl px-5 py-3 text-white text-sm placeholder:text-white/30 transition-colors duration-300" />
                </div>
                <textarea name="message" placeholder="Tell us about your project..." value={form.message} onChange={handleChange} required rows={6}
                  className="w-full bg-white/[0.05] border border-white/10 focus:border-[#00F5FF] focus:outline-none rounded-xl px-5 py-3 text-white text-sm placeholder:text-white/30 resize-none transition-colors duration-300" />
                <button type="submit" disabled={loading}
                  className="bg-gradient-to-r from-[#00F5FF] to-[#7C3AED] text-white font-bold text-sm py-3 rounded-xl hover:scale-[1.02] transition-transform duration-300 disabled:opacity-60 disabled:cursor-not-allowed">
                  {loading ? "Sending..." : "Send Message →"}
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden h-40">
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80" alt="Workspace" className="w-full h-full object-cover" />
            </div>
            {CONTACT_INFO.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#00F5FF]/10 rounded-xl flex items-center justify-center text-lg shrink-0">{item.icon}</div>
                <div>
                  <p className="text-white/40 text-xs tracking-widest uppercase mb-1">{item.label}</p>
                  <p className="text-white font-medium text-sm">{item.value}</p>
                </div>
              </div>
            ))}
            <div className="pt-2 border-t border-white/10">
              <p className="text-white/40 text-xs tracking-widest uppercase mb-3">Follow Us</p>
              <div className="flex flex-wrap gap-2">
                {["Twitter", "LinkedIn", "GitHub", "Dribbble"].map((s) => (
                  <a key={s} href="#" className="text-xs text-white/40 bg-white/5 border border-white/10 hover:border-[#00F5FF]/50 hover:text-[#00F5FF] px-3 py-2 rounded-lg transition-all duration-300">{s}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
