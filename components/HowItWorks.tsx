"use client";
import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    icon: "📋",
    title: "Free Consultation",
    desc: "Our energy expert visits your home to assess your roof, energy usage, and solar potential. No cost, no commitment.",
    color: "from-orange-400 to-orange-500",
  },
  {
    step: "02",
    icon: "📐",
    title: "Custom System Design",
    desc: "We create a tailored solar layout optimized for your roof orientation, shading, and energy goals using industry-leading software.",
    color: "from-amber-400 to-orange-400",
  },
  {
    step: "03",
    icon: "🔧",
    title: "Professional Installation",
    desc: "Our certified technicians install your system in 1–3 days. We handle all permits, inspections, and utility paperwork.",
    color: "from-navy-700 to-blue-600",
  },
  {
    step: "04",
    icon: "⚡",
    title: "Start Saving",
    desc: "Flip the switch and watch your meter spin backwards! Monitor your production in real-time via our mobile app.",
    color: "from-green-500 to-teal-500",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-navy-700/10 text-navy-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">
            ⚡ Simple Process
          </span>
          <h2 className="font-outfit text-4xl md:text-5xl font-bold text-navy-700 mb-4">
            How Solar Works With Us
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            From consultation to clean power in as little as 4–6 weeks.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-300 via-navy-700/30 to-green-300 mx-24" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ step, icon, title, desc, color }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className="relative group"
              >
                <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all">
                  {/* Step number */}
                  <div className={`w-14 h-14 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                    {icon}
                  </div>

                  <div className="absolute -top-3 right-6 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Step {step}
                  </div>

                  <h3 className="font-outfit font-bold text-xl text-navy-700 mb-3">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>

                {/* Arrow connector */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-4 top-20 z-10 w-8 h-8 bg-white rounded-full shadow-md items-center justify-center text-orange-500">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-navy-700 to-navy-800 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8"
        >
          <div className="flex-1">
            <h3 className="font-outfit font-bold text-2xl text-white mb-2">
              From Quote to Power-On in 4–6 Weeks
            </h3>
            <p className="text-white/70">
              We handle everything — permits, utility interconnection, inspections. You just enjoy the savings.
            </p>
          </div>
          <div className="flex gap-8">
            {[
              { num: "Day 1", label: "Consultation" },
              { num: "Week 2", label: "Design & Permit" },
              { num: "Week 4", label: "Installation" },
              { num: "Week 6", label: "Go Live!" },
            ].map(({ num, label }) => (
              <div key={num} className="text-center">
                <p className="font-outfit font-bold text-orange-400 text-lg">{num}</p>
                <p className="text-white/60 text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
