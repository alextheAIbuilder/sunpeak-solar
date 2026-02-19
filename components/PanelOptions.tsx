"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const panels = [
  {
    name: "SunPeak Essential",
    watt: "380W",
    eff: "19.5%",
    warranty: "10 years",
    price: "$2.40/W",
    badge: null,
    features: ["Standard efficiency", "Basic monitoring", "10-yr performance guarantee", "Weather resistant"],
    color: "border-gray-200",
    highlight: false,
  },
  {
    name: "SunPeak Pro",
    watt: "420W",
    eff: "21.4%",
    warranty: "25 years",
    price: "$2.80/W",
    badge: "Most Popular",
    features: ["High efficiency cells", "Real-time monitoring app", "25-yr performance guarantee", "Anti-soiling coating", "Microinverter included"],
    color: "border-orange-400",
    highlight: true,
  },
  {
    name: "SunPeak Elite",
    watt: "460W",
    eff: "23.1%",
    warranty: "25 years",
    price: "$3.40/W",
    badge: "Best Performance",
    features: ["Premium bifacial cells", "AI-powered monitoring", "25-yr full warranty", "Anti-soiling + self-cleaning", "Integrated battery ready", "Priority support"],
    color: "border-navy-700",
    highlight: false,
  },
];

export default function PanelOptions() {
  const [selected, setSelected] = useState(1);

  return (
    <section id="panels" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-semibold mb-4">
            🔆 Panel Lineup
          </span>
          <h2 className="font-outfit text-4xl md:text-5xl font-bold text-navy-700 mb-4">
            Choose Your Solar Panel
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            All panels are Tier 1 certified and come with professional installation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {panels.map(({ name, watt, eff, warranty, price, badge, features, color, highlight }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelected(i)}
              className={`relative bg-white rounded-3xl p-8 border-2 cursor-pointer transition-all ${
                color
              } ${selected === i ? "shadow-2xl" : "shadow-sm hover:shadow-md"} ${
                highlight ? "ring-4 ring-orange-400/30" : ""
              }`}
            >
              {badge && (
                <div
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white ${
                    highlight ? "bg-orange-500" : "bg-navy-700"
                  }`}
                >
                  {badge}
                </div>
              )}

              <h3 className="font-outfit font-bold text-xl text-navy-700 mb-2">{name}</h3>

              <div className="grid grid-cols-2 gap-3 my-6">
                {[
                  { label: "Power", val: watt },
                  { label: "Efficiency", val: eff },
                  { label: "Warranty", val: warranty },
                  { label: "Price", val: price },
                ].map(({ label, val }) => (
                  <div key={label} className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400">{label}</p>
                    <p className="font-outfit font-bold text-navy-700 text-lg">{val}</p>
                  </div>
                ))}
              </div>

              <ul className="space-y-2 mb-8">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-orange-500">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`w-full block text-center py-3 rounded-2xl font-bold text-sm transition-all ${
                  highlight || selected === i
                    ? "bg-orange-500 text-white hover:bg-orange-600"
                    : "bg-gray-100 text-navy-700 hover:bg-gray-200"
                }`}
              >
                Select {name.split(" ")[1]}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Comparison note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 text-sm mt-8"
        >
          * All prices include installation. Final cost depends on system size and local incentives.
          Federal tax credit (26%) applies to all systems.
        </motion.p>
      </div>
    </section>
  );
}
