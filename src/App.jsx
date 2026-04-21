// ============================================================
// FILE: App.jsx
// KAAM: Root component — sabhi sections ek saath render karta hai
// NAYA: Team section add kiya gaya hai
// SPEED INSIGHTS: Vercel Speed Insights track karne ke liye add kiya
// ============================================================

import { SpeedInsights } from "@vercel/speed-insights/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-[#070711] text-white font-sans scroll-smooth">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
      <SpeedInsights />
    </div>
  );
}

export default App;
