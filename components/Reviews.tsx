"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    name: "Sarah M.",
    location: "San Jose, CA",
    rating: 5,
    text: "SunPeak transformed our energy bills! We went from $280/month to $45/month. The installation crew was professional and finished in one day. Best investment we've made in our home.",
    savings: "$2,820/yr",
    system: "10.2 kW system",
  },
  {
    name: "James & Linda T.",
    location: "Phoenix, AZ",
    rating: 5,
    text: "We were skeptical at first, but the free consultation sold us. Our system has been running perfectly for 2 years. We've saved over $3,600 total and the monitoring app is incredible.",
    savings: "$1,800/yr",
    system: "8.4 kW system",
  },
  {
    name: "Carlos R.",
    location: "Austin, TX",
    rating: 5,
    text: "Excellent from start to finish. SunPeak handled all the permits and utility paperwork — we didn't have to do anything. Our electricity bill is now essentially zero.",
    savings: "$2,400/yr",
    system: "12.6 kW system",
  },
  {
    name: "Michael & Amy K.",
    location: "Denver, CO",
    rating: 5,
    text: "The team was knowledgeable, punctual, and left the site spotless. We combined the federal tax credit with our state rebate and covered 35% of the system cost. Incredible value.",
    savings: "$1,560/yr",
    system: "7.2 kW system",
  },
  {
    name: "Priya N.",
    location: "Houston, TX",
    rating: 5,
    text: "I researched 5 solar companies and SunPeak clearly stood out — better panels, better warranty, and honest pricing. My ROI projection has been spot-on so far. Highly recommend!",
    savings: "$2,100/yr",
    system: "9.8 kW system",
  },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(n)].map((_, i) => (
        <span key={i} className="text-orange-400">★</span>
      ))}
    </div>
  );
}

export default function Reviews() {
  const [current, setCurrent] = useState(0);

  return (
    <section id="reviews" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">
            ⭐ Customer Stories
          </span>
          <h2 className="font-outfit text-4xl md:text-5xl font-bold text-navy-700 mb-4">
            Real People. Real Savings.
          </h2>
          <div className="flex items-center justify-center gap-2 text-gray-500">
            <span className="flex gap-0.5 text-orange-400">{"★★★★★"}</span>
            <span className="font-semibold text-navy-700">4.9/5</span>
            <span>from 3,200+ verified reviews</span>
          </div>
        </motion.div>

        {/* Featured review */}
        <div className="max-w-4xl mx-auto mb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl p-10 shadow-xl border border-gray-100"
            >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <Stars n={reviews[current].rating} />
                  <p className="text-gray-700 text-lg leading-relaxed mt-4 mb-6 italic">
                    &ldquo;{reviews[current].text}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {reviews[current].name[0]}
                    </div>
                    <div>
                      <p className="font-bold text-navy-700">{reviews[current].name}</p>
                      <p className="text-gray-400 text-sm">{reviews[current].location}</p>
                    </div>
                  </div>
                </div>
                <div className="md:w-48 flex flex-col gap-4">
                  <div className="bg-orange-50 rounded-2xl p-4 text-center">
                    <p className="text-gray-500 text-xs">Annual Savings</p>
                    <p className="font-outfit font-bold text-2xl text-orange-500 mt-1">{reviews[current].savings}</p>
                  </div>
                  <div className="bg-navy-700/5 rounded-2xl p-4 text-center">
                    <p className="text-gray-500 text-xs">System</p>
                    <p className="font-outfit font-bold text-navy-700 mt-1">{reviews[current].system}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-3 mt-6">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all rounded-full ${
                  i === current ? "w-8 h-3 bg-orange-500" : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mini grid */}
        <div className="grid md:grid-cols-3 gap-4">
          {reviews.slice(0, 3).map(({ name, location, rating, text }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-gray-100"
            >
              <Stars n={rating} />
              <p className="text-gray-600 text-sm mt-3 line-clamp-3 italic">&ldquo;{text}&rdquo;</p>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-sm">
                  {name[0]}
                </div>
                <div>
                  <p className="font-semibold text-navy-700 text-sm">{name}</p>
                  <p className="text-gray-400 text-xs">{location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
