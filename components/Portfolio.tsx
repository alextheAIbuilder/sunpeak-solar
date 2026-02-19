"use client";
import { motion } from "framer-motion";

const projects = [
  { type: "Residential", location: "San Jose, CA", kw: "8.4 kW", panels: 20, savings: "$190/mo", color: "from-orange-400 to-amber-500", emoji: "🏡" },
  { type: "Commercial", location: "Austin, TX", kw: "42 kW", panels: 100, savings: "$1,200/mo", color: "from-navy-700 to-blue-600", emoji: "🏢" },
  { type: "Residential", location: "Phoenix, AZ", kw: "12.6 kW", panels: 30, savings: "$280/mo", color: "from-teal-500 to-green-500", emoji: "🏠" },
  { type: "Agricultural", location: "Fresno, CA", kw: "75 kW", panels: 180, savings: "$2,800/mo", color: "from-green-500 to-emerald-600", emoji: "🌾" },
  { type: "Residential", location: "Denver, CO", kw: "9.8 kW", panels: 24, savings: "$220/mo", color: "from-amber-500 to-orange-500", emoji: "🏘️" },
  { type: "Industrial", location: "Houston, TX", kw: "200 kW", panels: 480, savings: "$9,500/mo", color: "from-blue-600 to-indigo-600", emoji: "🏭" },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-semibold mb-4">
            🏆 Our Work
          </span>
          <h2 className="font-outfit text-4xl md:text-5xl font-bold text-navy-700 mb-4">
            50,000+ Installations & Counting
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            From single-family homes to industrial complexes — we've done it all.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(({ type, location, kw, panels, savings, color, emoji }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer"
            >
              {/* Visual */}
              <div className={`bg-gradient-to-br ${color} h-48 flex items-center justify-center relative`}>
                <span className="text-8xl group-hover:scale-110 transition-transform">{emoji}</span>
                <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-white text-xs font-semibold">
                  {type}
                </div>
                <div className="absolute bottom-4 right-4 bg-black/30 backdrop-blur-sm rounded-xl px-3 py-2 text-white text-right">
                  <p className="font-outfit font-bold text-xl">{kw}</p>
                  <p className="text-xs opacity-80">System Size</p>
                </div>
              </div>

              {/* Info */}
              <div className="bg-white p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-outfit font-bold text-navy-700 text-lg">{location}</h3>
                    <p className="text-gray-400 text-sm">{panels} panels installed</p>
                  </div>
                  <div className="text-right">
                    <p className="text-green-600 font-bold text-lg">{savings}</p>
                    <p className="text-gray-400 text-xs">Monthly savings</p>
                  </div>
                </div>

                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${color} rounded-full`}
                    style={{ width: `${60 + i * 5}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">{60 + i * 5}% energy offset achieved</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { num: "50K+", label: "Homes Powered", icon: "🏠" },
            { num: "2.4 GW", label: "Total Capacity", icon: "⚡" },
            { num: "1.2M", label: "Tons CO₂ Offset", icon: "🌱" },
            { num: "$89M", label: "Customer Savings", icon: "💰" },
          ].map(({ num, label, icon }) => (
            <div key={label} className="bg-gray-50 rounded-2xl p-6 text-center">
              <div className="text-3xl mb-2">{icon}</div>
              <p className="font-outfit font-bold text-3xl text-navy-700">{num}</p>
              <p className="text-gray-500 text-sm mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
