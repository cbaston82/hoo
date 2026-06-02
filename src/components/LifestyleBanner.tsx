"use client";

import { motion } from "framer-motion";

export default function LifestyleBanner() {
  return (
    <section className="relative min-h-[70vh] sm:min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0f0f0f]" />
      {/* Red glow accent */}
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[#C1121F]/8 blur-[150px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-[#C1121F]/5 blur-[100px] pointer-events-none" />

      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden select-none pointer-events-none">
        <span className="font-display text-[20vw] text-white/[0.03] whitespace-nowrap">
          HOLD OUR OWN
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 text-center">
        <div className="flex flex-col items-center gap-4 sm:gap-6">
          {["Strength.", "Loyalty.", "Independence."].map((word, index) => (
            <motion.div
              key={word}
              initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: "easeOut", delay: index * 0.15 }}
            >
              <span
                className={`font-display block leading-none ${
                  index === 1
                    ? "text-[#C1121F] text-7xl sm:text-9xl lg:text-[140px]"
                    : "text-white text-6xl sm:text-8xl lg:text-[120px]"
                }`}
              >
                {word}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 flex items-center justify-center gap-6"
        >
          <div className="flex-1 max-w-[120px] h-px bg-white/20" />
          <span className="text-white/30 text-xs tracking-[0.4em] uppercase font-semibold">
            Hold Our Own
          </span>
          <div className="flex-1 max-w-[120px] h-px bg-white/20" />
        </motion.div>
      </div>
    </section>
  );
}
