"use client";
import { useState } from "react";
import { motion } from "framer-motion";

type FormData = {
  name: string;
  email: string;
  phone: string;
  roofType: string;
  roofAge: string;
  monthlyBill: string;
  ownership: string;
  message: string;
};

export default function QuoteForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    roofType: "",
    roofAge: "",
    monthlyBill: "",
    ownership: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (k: keyof FormData, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-navy-700">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block bg-orange-500/20 text-orange-400 px-4 py-1 rounded-full text-sm font-semibold mb-6 border border-orange-500/30">
              ☀️ Free No-Obligation Quote
            </span>
            <h2 className="font-outfit text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Start Your Solar Journey Today
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Fill out the form and one of our solar experts will contact you within 24 hours with a
              personalized quote and savings estimate.
            </p>

            <div className="space-y-5">
              {[
                { icon: "⚡", text: "Response within 24 hours" },
                { icon: "🔒", text: "No pushy sales tactics, ever" },
                { icon: "📋", text: "Detailed savings report included" },
                { icon: "🏠", text: "On-site roof assessment at no cost" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-white/80">
                  <div className="w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center text-sm">
                    {icon}
                  </div>
                  <span>{text}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-white/60 text-sm mb-1">📞 Prefer to call?</p>
              <p className="text-white font-outfit font-bold text-2xl">1-800-SUNPEAK</p>
              <p className="text-white/50 text-sm mt-1">Mon–Fri 8AM–6PM, Sat 9AM–4PM</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8"
          >
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">☀️</div>
                <h3 className="font-outfit font-bold text-2xl text-navy-700 mb-3">
                  Thank You, {form.name}!
                </h3>
                <p className="text-gray-500">
                  We&apos;ve received your request. A solar expert will contact you within 24 hours
                  with your personalized quote.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-outfit font-bold text-2xl text-navy-700 mb-6">Get Your Free Quote</h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-600 block mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="John Smith"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-orange-400 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600 block mb-1.5">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      placeholder="(555) 123-4567"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-orange-400 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-600 block mb-1.5">Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="john@example.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-orange-400 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-600 block mb-1.5">Roof Type *</label>
                    <select
                      required
                      value={form.roofType}
                      onChange={(e) => update("roofType", e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-orange-400 text-sm"
                    >
                      <option value="">Select type</option>
                      <option>Asphalt Shingle</option>
                      <option>Metal / Standing Seam</option>
                      <option>Clay / Concrete Tile</option>
                      <option>Flat Roof</option>
                      <option>Slate</option>
                      <option>Wood Shake</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600 block mb-1.5">Roof Age</label>
                    <select
                      value={form.roofAge}
                      onChange={(e) => update("roofAge", e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-orange-400 text-sm"
                    >
                      <option value="">Select age</option>
                      <option>0–5 years</option>
                      <option>6–10 years</option>
                      <option>11–15 years</option>
                      <option>16–20 years</option>
                      <option>20+ years</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-600 block mb-1.5">Monthly Bill *</label>
                    <select
                      required
                      value={form.monthlyBill}
                      onChange={(e) => update("monthlyBill", e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-orange-400 text-sm"
                    >
                      <option value="">Select range</option>
                      <option>Under $100</option>
                      <option>$100 – $150</option>
                      <option>$150 – $250</option>
                      <option>$250 – $400</option>
                      <option>Over $400</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600 block mb-1.5">Home Ownership</label>
                    <select
                      value={form.ownership}
                      onChange={(e) => update("ownership", e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-orange-400 text-sm"
                    >
                      <option value="">Select</option>
                      <option>Own my home</option>
                      <option>Rent (HOA approval needed)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-600 block mb-1.5">Additional Notes</label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Any additional details about your property or energy goals..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-orange-400 text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-bold text-base transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-orange-500/30"
                >
                  ☀️ Get My Free Solar Quote
                </button>

                <p className="text-center text-gray-400 text-xs">
                  🔒 Your information is secure and never shared with third parties.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
