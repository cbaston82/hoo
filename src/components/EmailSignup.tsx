"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-28 px-4 sm:px-6 lg:px-8 bg-[#1A1A1A] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[#C1121F]/5 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-[#C1121F]/30" />

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[#C1121F] text-xs font-semibold tracking-[0.4em] uppercase mb-4">
            Inner Circle
          </p>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-none mb-6">
            Stay Connected
          </h2>
          <p className="text-white/50 text-base sm:text-lg leading-relaxed mb-10 max-w-md mx-auto">
            Be first to hear about new drops, exclusive releases, and members-only offers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-6"
            >
              <div className="inline-flex items-center gap-3 text-white">
                <div className="w-8 h-8 rounded-full bg-[#C1121F] flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="text-lg font-semibold">You&apos;re in. Welcome to the movement.</span>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder="Enter your email address"
                  required
                  className={`w-full px-5 py-4 bg-[#2a2a2a] text-white placeholder-white/30 text-sm outline-none border transition-colors duration-200 ${
                    focused ? "border-[#C1121F]" : "border-white/10"
                  }`}
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03, backgroundColor: "#9e0e18" }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 bg-[#C1121F] text-white text-sm font-semibold tracking-[0.2em] uppercase whitespace-nowrap transition-colors duration-200"
              >
                Join the Movement
              </motion.button>
            </form>
          )}

          <p className="mt-4 text-white/25 text-xs tracking-wide">
            No spam. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
