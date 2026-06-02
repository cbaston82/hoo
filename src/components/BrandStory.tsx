"use client";

import { motion } from "framer-motion";

export default function BrandStory() {
  return (
    <section id="about" className="py-32 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Large editorial text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <p className="text-[#C1121F] text-xs font-semibold tracking-[0.4em] uppercase mb-6">
              Our Story
            </p>
            <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl xl:text-[100px] text-white leading-[0.85] mb-10">
              More
              <br />
              Than
              <br />
              <span className="text-[#C1121F]">Clothing.</span>
            </h2>

            {/* Decorative line */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-px bg-[#C1121F]" />
              <div className="w-3 h-px bg-white/20" />
            </div>

            <div className="space-y-5">
              <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-md">
                HOO was built for people who refuse to wait for permission. We represent those who
                stand tall through adversity, protect their circle, and create their own path.
              </p>
              <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-md">
                Hold Our Own is more than a name.{" "}
                <span className="text-white font-semibold">It is a mindset.</span>
              </p>
            </div>

            <motion.a
              href="#collection"
              whileHover={{ scale: 1.03, backgroundColor: "#9e0e18" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 mt-10 px-8 py-4 bg-[#C1121F] text-white text-sm font-semibold tracking-[0.2em] uppercase"
            >
              Shop the Vision
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </motion.a>
          </motion.div>

          {/* Right: Visual element */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="relative"
          >
            {/* Main image placeholder */}
            <div className="relative aspect-[4/5] bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-[180px] text-white/5 select-none leading-none">
                  HOO
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/60 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="font-display text-2xl text-white/40 tracking-widest">
                  HOLD OUR OWN
                </p>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-[#C1121F] p-6 w-32 h-32 flex flex-col items-center justify-center text-center"
            >
              <span className="font-display text-4xl text-white leading-none">HOO</span>
              <span className="text-white/70 text-[9px] tracking-widest uppercase mt-1">
                Est. 2024
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Values bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-24 pt-12 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-8"
        >
          {["Resilience", "Loyalty", "Discipline", "Community"].map((value) => (
            <div key={value} className="flex flex-col items-start">
              <div className="w-6 h-0.5 bg-[#C1121F] mb-4" />
              <span className="font-display text-2xl sm:text-3xl text-white tracking-wide">
                {value}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
