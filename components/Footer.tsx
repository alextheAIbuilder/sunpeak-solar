export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
                </svg>
              </div>
              <span className="font-outfit font-bold text-xl">SunPeak <span className="text-orange-400">Solar</span></span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Empowering homeowners with clean, affordable solar energy since 2012.
            </p>
            <div className="flex gap-3">
              {["📘", "🐦", "📷", "▶️"].map((icon, i) => (
                <div key={i} className="w-9 h-9 bg-white/10 hover:bg-orange-500 rounded-full flex items-center justify-center cursor-pointer transition-colors text-sm">
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-outfit font-bold text-sm uppercase tracking-wider text-orange-400 mb-4">Services</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              {["Residential Solar", "Commercial Solar", "Battery Storage", "EV Chargers", "Solar Monitoring", "Maintenance"].map(s => (
                <li key={s} className="hover:text-orange-400 cursor-pointer transition-colors">{s}</li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-outfit font-bold text-sm uppercase tracking-wider text-orange-400 mb-4">Company</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              {["About Us", "Our Team", "Careers", "Blog", "Press", "Partner Program"].map(s => (
                <li key={s} className="hover:text-orange-400 cursor-pointer transition-colors">{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-outfit font-bold text-sm uppercase tracking-wider text-orange-400 mb-4">Contact</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li>📞 1-800-SUNPEAK</li>
              <li>📧 hello@sunpeaksolar.com</li>
              <li>📍 1234 Solar Ave, San Jose, CA 95101</li>
              <li>🕐 Mon–Fri 8AM–6PM</li>
              <li>🌐 Licensed in 12 states</li>
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {["⚡ NABCEP Certified", "🏆 BBB A+ Rated", "🌿 Energy Star Partner", "🔧 Licensed & Insured", "✅ 25-Year Warranty"].map(cert => (
              <div key={cert} className="bg-white/5 rounded-full px-4 py-1.5 text-white/60 text-xs">
                {cert}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-sm">
          <p>© 2024 SunPeak Solar Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
