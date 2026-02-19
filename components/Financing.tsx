"use client";
import { motion } from "framer-motion";

const options = [
  {
    icon: "🚀",
    title: "$0 Down Solar Loan",
    tag: "Most Popular",
    tagColor: "bg-orange-500",
    desc: "Own your system from day one with no upfront payment. Low fixed monthly rate, often less than your current electricity bill.",
    benefits: ["Own the system outright", "26% Federal Tax Credit", "Increase home value", "Typical rate: 3.99–6.99%"],
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: "📋",
    title: "Solar Lease",
    tag: "Low Commitment",
    tagColor: "bg-blue-500",
    desc: "Pay a fixed monthly lease for your solar system. No ownership, but instant savings with predictable bills.",
    benefits: ["$0 down", "Fixed monthly payment", "Maintenance included", "Easy to transfer to new owner"],
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: "⚡",
    title: "Power Purchase Agreement",
    tag: "Pay for Power",
    tagColor: "bg-teal-500",
    desc: "Pay only for the power your panels produce at a locked-in rate below utility prices. Zero risk.",
    benefits: ["$0 down", "Only pay per kWh used", "Rate typically 20–30% below utility", "No maintenance costs"],
    color: "from-teal-500 to-teal-600",
  },
  {
    icon: "💳",
    title: "Cash Purchase",
    tag: "Best ROI",
    tagColor: "bg-green-500",
    desc: "Pay upfront for maximum long-term savings. Fastest payback period and highest lifetime return on investment.",
    benefits: ["Highest 25-yr savings", "Immediate 26% tax credit", "No monthly payments ever", "Maximum home value boost"],
    color: "from-green-500 to-green-600",
  },
];

export default function Financing() {
  return (
    <section id="financing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">
            💰 Flexible Financing
          </span>
          <h2 className="font-outfit text-4xl md:text-5xl font-bold text-navy-700 mb-4">
            No Barriers to Going Solar
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            We offer four ways to go solar — with or without upfront investment.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {options.map(({ icon, title, tag, tagColor, desc, benefits, color }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl border border-gray-100 transition-all"
            >
              {/* Top gradient bar */}
              <div className={`bg-gradient-to-r ${color} p-6 text-white`}>
                <div className="text-4xl mb-3">{icon}</div>
                <h3 className="font-outfit font-bold text-lg">{title}</h3>
                <span className={`inline-block ${tagColor} text-white text-xs font-bold px-3 py-1 rounded-full mt-2`}>
                  {tag}
                </span>
              </div>

              <div className="p-6">
                <p className="text-gray-500 text-sm mb-5 leading-relaxed">{desc}</p>
                <ul className="space-y-2">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Incentive teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-navy-700/5 rounded-3xl p-8 text-center"
        >
          <p className="text-gray-600 text-lg">
            🏛️ <strong className="text-navy-700">Federal Solar Tax Credit (ITC):</strong> Get back 30% of your total system cost on your taxes.
            Plus state and local rebates up to{" "}
            <strong className="text-orange-500">$4,000 additional savings!</strong>
          </p>
          <a href="#contact" className="inline-block mt-4 bg-navy-700 text-white px-6 py-3 rounded-full font-semibold hover:bg-navy-800 transition-all">
            See All Incentives →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
