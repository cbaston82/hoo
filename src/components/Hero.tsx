"use client";

import { motion } from "framer-motion";

function FadeUp({
  delay = 0,
  children,
  className,
}: {
  delay?: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1A1A1A] to-[#0f0f0f]" />
      {/* Red glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C1121F]/10 rounded-full blur-[120px] pointer-events-none" />
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Background HOO */}
        <span className="font-display text-[120px] sm:text-[160px] lg:text-[200px] leading-none text-white/[0.03] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none whitespace-nowrap">
          HOO
        </span>

        <FadeUp delay={0.1}>
          <p className="text-[#C1121F] text-xs sm:text-sm font-semibold tracking-[0.4em] uppercase mb-6">
            Hold Our Own
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl xl:text-9xl text-white leading-[0.9] mb-6">
            Built with
            <br />
            <span className="text-[#C1121F]">Love.</span>
          </h1>
        </FadeUp>

        <FadeUp delay={0.5}>
          <p className="font-display text-2xl sm:text-3xl lg:text-4xl text-white/80 mb-6 tracking-wide">
            Made for Those Who Hold Their Own.
          </p>
        </FadeUp>

        <FadeUp delay={0.65}>
          <p className="text-white/50 text-sm sm:text-base max-w-md mx-auto mb-10 leading-relaxed">
            Streetwear inspired by resilience, loyalty, and self determination.
          </p>
        </FadeUp>

        <FadeUp delay={0.8}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#collection"
              whileHover={{ scale: 1.05, backgroundColor: "#9e0e18" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 bg-[#C1121F] text-white text-sm font-semibold tracking-[0.2em] uppercase transition-colors duration-200"
            >
              Shop Collection
            </motion.a>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.08)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 border border-white/30 text-white text-sm font-semibold tracking-[0.2em] uppercase transition-all duration-200"
            >
              Our Story
            </motion.a>
          </div>
        </FadeUp>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}
