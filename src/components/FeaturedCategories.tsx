"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const categories = [
  {
    title: "Best Sellers",
    subtitle: "The essentials everyone reaches for",
  },
  {
    title: "New Arrivals",
    subtitle: "Fresh drops, just landed",
  },
  {
    title: "Limited Releases",
    subtitle: "Exclusive. Once it's gone, it's gone.",
  },
];

export default function FeaturedCategories() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-[#C1121F] text-xs font-semibold tracking-[0.4em] uppercase mb-3">
            Browse
          </p>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-none">
            Shop by Category
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.12 }}
              className="group relative"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#2a2a2a]">
                <Image
                  src="/hoo-tee.png"
                  alt={cat.title}
                  fill
                  className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <h3 className="font-display text-3xl sm:text-4xl text-white mb-1 group-hover:text-[#C1121F] transition-colors duration-300">
                    {cat.title}
                  </h3>
                  <p className="text-white/50 text-xs mb-5 tracking-wide">{cat.subtitle}</p>
                  <motion.a
                    href="#collection"
                    whileHover={{ x: 6 }}
                    className="inline-flex items-center gap-2 text-white text-xs font-semibold tracking-[0.2em] uppercase group/btn"
                  >
                    Explore
                    <svg
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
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
                </div>

                {/* Hover border */}
                <div className="absolute inset-0 border border-transparent group-hover:border-[#C1121F]/30 transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
