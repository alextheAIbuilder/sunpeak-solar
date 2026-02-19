"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Calculator", "How It Works", "Panels", "Financing", "Reviews", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center solar-glow">
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
            </svg>
          </div>
          <span className={`font-outfit font-bold text-xl ${scrolled ? "text-navy-700" : "text-white"}`}>
            SunPeak <span className="text-orange-500">Solar</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/ /g, "-")}`}
              className={`text-sm font-medium transition-colors hover:text-orange-500 ${
                scrolled ? "text-navy-700" : "text-white/90"
              }`}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:scale-105 hover:shadow-lg"
          >
            Free Quote
          </a>
        </div>

        {/* Mobile burger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${scrolled ? "bg-navy-700" : "bg-white"}`} />
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${scrolled ? "bg-navy-700" : "bg-white"}`} />
          <div className={`w-4 h-0.5 transition-all ${scrolled ? "bg-navy-700" : "bg-white"}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/ /g, "-")}`}
              className="text-navy-700 font-medium hover:text-orange-500"
              onClick={() => setMobileOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-orange-500 text-white px-5 py-2.5 rounded-full font-semibold text-sm text-center"
            onClick={() => setMobileOpen(false)}
          >
            Free Quote
          </a>
        </div>
      )}
    </nav>
  );
}
