"use client";
import { motion } from "framer-motion";

const incentives = [
  {
    icon: "🏛️",
    type: "Federal",
    name: "Investment Tax Credit (ITC)",
    amount: "30% of system cost",
    desc: "Directly reduces your federal income tax. A $20,000 system = $6,000 back.",
    color: "bg-blue-50 border-blue-200",
    badge: "bg-blue-500",
  },
  {
    icon: "🏠",
    type: "California",
    name: "Self-Generation Incentive",
    amount: "Up to $3,000",
    desc: "SGIP rebate for battery storage paired with solar systems.",
    color: "bg-orange-50 border-orange-200",
    badge: "bg-orange-500",
  },
  {
    icon: "⚡",
    type: "Utility",
    name: "Net Energy Metering 3.0",
    amount: "Credits on bill",
    desc: "Sell excess power back to the grid and earn credits on your next bill.",
    color: "bg-green-50 border-green-200",
    badge: "bg-green-500",
  },
  {
    icon: "📊",
    type: "Property",
    name: "Property Tax Exclusion",
    amount: "100% excluded",
    desc: "Solar installations are excluded from property tax assessments in many states.",
    color: "bg-purple-50 border-purple-200",
    badge: "bg-purple-500",
  },
  {
    icon: "💲",
    type: "Sales Tax",
    name: "Sales Tax Exemption",
    amount: "Save ~$500–2,500",
    desc: "Many states exempt solar equipment from sales tax. Ask your consultant.",
    color: "bg-teal-50 border-teal-200",
    badge: "bg-teal-500",
  },
  {
    icon: "🌐",
    type: "Local",
    name: "City/County Rebates",
    amount: "Varies by area",
    desc: "Additional local utility rebates of $500–2,000 available in many areas.",
    color: "bg-yellow-50 border-yellow-200",
    badge: "bg-yellow-500",
  },
];

export default function Incentives() {
  return (
    <section id="incentives" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">
            🏛️ Tax Incentives
          </span>
          <h2 className="font-outfit text-4xl md:text-5xl font-bold text-navy-700 mb-4">
            Government Incentives & Rebates
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Stack federal, state, and local incentives to dramatically reduce your installation cost.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {incentives.map(({ icon, type, name, amount, desc, color, badge }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className={`${color} border rounded-2xl p-6 transition-all`}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">{icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`${badge} text-white text-xs font-bold px-2 py-0.5 rounded`}>
                      {type}
                    </span>
                  </div>
                  <h3 className="font-outfit font-bold text-navy-700 text-base mb-1">{name}</h3>
                  <p className="text-orange-600 font-bold text-lg mb-2">{amount}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Total savings bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-navy-700 to-blue-800 rounded-3xl p-8 text-white text-center"
        >
          <p className="font-outfit text-2xl font-bold mb-2">
            Stack Your Savings — Up to <span className="text-orange-400">45% Off</span> System Cost
          </p>
          <p className="text-white/70 mb-6">
            Federal ITC (30%) + State rebates + Local incentives = Maximum savings
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold transition-all hover:scale-105"
            >
              Check My Incentives →
            </a>
            <a
              href="#calculator"
              className="border border-white/40 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-all"
            >
              Recalculate with Incentives
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
