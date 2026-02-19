"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero">
      {/* Animated solar rays */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute origin-bottom-left"
            style={{
              bottom: "20%",
              left: "60%",
              width: "2px",
              height: "35vh",
              background: "linear-gradient(to top, rgba(245,158,11,0.3), transparent)",
              rotate: `${i * 45}deg`,
              transformOrigin: "bottom center",
            }}
            animate={{ opacity: [0.3, 0.8, 0.3], scaleY: [0.8, 1.1, 0.8] }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
        {/* Sun */}
        <motion.div
          className="absolute rounded-full"
          style={{ bottom: "20%", right: "15%", width: 200, height: 200 }}
          animate={{ scale: [1, 1.05, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <div className="w-full h-full rounded-full bg-gradient-to-br from-orange-400 to-orange-600 opacity-80 blur-2xl" />
        </motion.div>
        {/* House silhouette with solar panels */}
        <div className="absolute bottom-0 right-0 w-full max-w-2xl">
          <svg viewBox="0 0 600 350" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full opacity-30">
            {/* House */}
            <polygon points="300,50 100,200 500,200" fill="#1E3A5F" stroke="#F59E0B" strokeWidth="2"/>
            <rect x="150" y="200" width="300" height="150" fill="#1E3A5F" stroke="#F59E0B" strokeWidth="2"/>
            {/* Door */}
            <rect x="265" y="280" width="70" height="70" rx="5" fill="#0F1F33"/>
            {/* Windows */}
            <rect x="175" y="230" width="60" height="50" rx="4" fill="#F59E0B" opacity="0.7"/>
            <rect x="365" y="230" width="60" height="50" rx="4" fill="#F59E0B" opacity="0.7"/>
            {/* Solar panels on roof */}
            <rect x="200" y="130" width="45" height="30" rx="2" fill="#F59E0B" opacity="0.9" transform="rotate(-35 222 145)"/>
            <rect x="250" y="110" width="45" height="30" rx="2" fill="#F59E0B" opacity="0.9" transform="rotate(-35 272 125)"/>
            <rect x="300" y="90" width="45" height="30" rx="2" fill="#F59E0B" opacity="0.9" transform="rotate(-35 322 105)"/>
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-12 grid lg:grid-cols-2 items-center gap-12">
        <div>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/40 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
            <span className="text-orange-400 text-sm font-medium">Clean Energy for Your Home</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-outfit text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Power Your Home
            <br />
            <span className="text-gradient">with Sunshine</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-white/80 text-lg md:text-xl mb-8 max-w-lg leading-relaxed"
          >
            Join 50,000+ homeowners who switched to solar and are saving an average of{" "}
            <strong className="text-orange-400">$1,800/year</strong>. Expert installation,
            25-year warranty, zero upfront costs available.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/30 text-center"
            >
              ☀️ Get Free Solar Quote
            </a>
            <a
              href="#calculator"
              className="border border-white/30 hover:border-orange-400 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:bg-white/10 text-center"
            >
              Calculate Savings
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-3 gap-6 mt-12 pt-10 border-t border-white/10"
          >
            {[
              { num: "50K+", label: "Installations" },
              { num: "$1.8K", label: "Avg. Annual Savings" },
              { num: "25yr", label: "Warranty" },
            ].map(({ num, label }) => (
              <div key={label}>
                <p className="font-outfit font-bold text-3xl text-orange-400">{num}</p>
                <p className="text-white/60 text-sm mt-1">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right side — floating stat card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 max-w-sm ml-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-white/60 text-sm">Monthly Savings</p>
                <p className="font-outfit font-bold text-4xl text-white mt-1">$152</p>
              </div>
              <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center text-3xl">
                ☀️
              </div>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-orange-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "78%" }}
                transition={{ delay: 1, duration: 1.5 }}
              />
            </div>
            <div className="flex justify-between text-xs text-white/60 mt-2">
              <span>Energy offset: 78%</span>
              <span>Target: 100%</span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-white/60 text-xs">CO₂ Offset</p>
                <p className="text-white font-bold text-lg mt-0.5">4.2 tons/yr</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-white/60 text-xs">ROI Period</p>
                <p className="text-white font-bold text-lg mt-0.5">6.5 years</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-2 bg-orange-400 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
