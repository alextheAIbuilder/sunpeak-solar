"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function SavingsCalculator() {
  const [monthlyBill, setMonthlyBill] = useState(150);
  const [roofSize, setRoofSize] = useState<"small" | "medium" | "large">("medium");
  const [panels, setPanels] = useState(0);
  const [annualSavings, setAnnualSavings] = useState(0);
  const [co2Offset, setCo2Offset] = useState(0);
  const [payback, setPayback] = useState(0);

  useEffect(() => {
    const sizeMultiplier = roofSize === "small" ? 0.7 : roofSize === "large" ? 1.3 : 1;
    const estimatedPanels = Math.round((monthlyBill / 25) * sizeMultiplier);
    const monthly = Math.round(monthlyBill * 0.72);
    const annual = monthly * 12;
    const co2 = Math.round(estimatedPanels * 0.9);
    const systemCost = estimatedPanels * 800;
    const pb = Math.round((systemCost * 0.74) / annual * 10) / 10;

    setPanels(estimatedPanels);
    setAnnualSavings(annual);
    setCo2Offset(co2);
    setPayback(pb);
  }, [monthlyBill, roofSize]);

  return (
    <section id="calculator" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-semibold mb-4">
            💡 Savings Calculator
          </span>
          <h2 className="font-outfit text-4xl md:text-5xl font-bold text-navy-700 mb-4">
            See How Much You Could Save
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Enter your monthly electricity bill to get a personalized solar savings estimate.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Input side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 shadow-xl"
          >
            <h3 className="font-outfit font-bold text-2xl text-navy-700 mb-8">Your Home Details</h3>

            {/* Monthly bill slider */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <label className="font-semibold text-gray-700">Monthly Electricity Bill</label>
                <div className="bg-orange-50 border border-orange-200 rounded-xl px-4 py-2">
                  <span className="font-outfit font-bold text-2xl text-orange-500">${monthlyBill}</span>
                </div>
              </div>
              <input
                type="range"
                min="50"
                max="500"
                step="10"
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between text-sm text-gray-400 mt-2">
                <span>$50</span>
                <span>$500</span>
              </div>
            </div>

            {/* Roof size */}
            <div className="mb-8">
              <label className="font-semibold text-gray-700 block mb-3">Roof Size</label>
              <div className="grid grid-cols-3 gap-3">
                {(["small", "medium", "large"] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => setRoofSize(size)}
                    className={`py-3 rounded-xl font-semibold text-sm capitalize transition-all ${
                      roofSize === size
                        ? "bg-navy-700 text-white shadow-lg"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {size === "small" ? "🏠 Small" : size === "medium" ? "🏡 Medium" : "🏘️ Large"}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-2">
                {roofSize === "small" ? "Under 1,500 sq ft" : roofSize === "medium" ? "1,500–3,000 sq ft" : "Over 3,000 sq ft"}
              </p>
            </div>

            {/* Panels needed */}
            <div className="bg-navy-700/5 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white text-xl">☀️</div>
              <div>
                <p className="text-gray-500 text-sm">Recommended System Size</p>
                <p className="font-outfit font-bold text-2xl text-navy-700">
                  {panels} panels <span className="text-base font-normal text-gray-500">({panels * 400}W)</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Results side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 content-start"
          >
            {[
              {
                icon: "💰",
                label: "Annual Savings",
                value: `$${annualSavings.toLocaleString()}`,
                sub: `$${Math.round(annualSavings / 12)}/month`,
                color: "bg-orange-500",
                text: "text-white",
              },
              {
                icon: "🌱",
                label: "CO₂ Offset",
                value: `${co2Offset} tons`,
                sub: "per year",
                color: "bg-green-500",
                text: "text-white",
              },
              {
                icon: "📅",
                label: "Payback Period",
                value: `${payback} yrs`,
                sub: "After 26% tax credit",
                color: "bg-navy-700",
                text: "text-white",
              },
              {
                icon: "📈",
                label: "25-Year Savings",
                value: `$${(annualSavings * 25 * 1.03 / 1000).toFixed(0)}K`,
                sub: "Estimated lifetime",
                color: "bg-blue-600",
                text: "text-white",
              },
            ].map(({ icon, label, value, sub, color, text }) => (
              <motion.div
                key={label}
                whileHover={{ scale: 1.03 }}
                className={`${color} ${text} rounded-2xl p-6 flex flex-col gap-2`}
              >
                <span className="text-3xl">{icon}</span>
                <p className="text-sm opacity-80">{label}</p>
                <p className="font-outfit font-bold text-3xl">{value}</p>
                <p className="text-xs opacity-70">{sub}</p>
              </motion.div>
            ))}

            <div className="col-span-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
              <p className="font-outfit font-bold text-lg mb-2">Ready to start saving?</p>
              <p className="text-sm opacity-80 mb-4">
                Get a precise quote based on your roof assessment — free, no obligation.
              </p>
              <a
                href="#contact"
                className="inline-block bg-white text-orange-600 px-6 py-2.5 rounded-full font-bold text-sm hover:shadow-lg transition-all hover:scale-105"
              >
                Get My Free Quote →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
