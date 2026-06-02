"use client";

import { motion } from "framer-motion";

const communityPosts = [
  { id: 1, size: "col-span-2 row-span-2" },
  { id: 2, size: "" },
  { id: 3, size: "" },
  { id: 4, size: "" },
  { id: 5, size: "" },
  { id: 6, size: "col-span-2" },
];

const gradientPairs = [
  ["#1a1a1a", "#2d1a1a"],
  ["#1e1e1e", "#2a2a2a"],
  ["#1a1a1a", "#2a1e1e"],
  ["#1e1e1e", "#1a1a2a"],
  ["#2a1a1a", "#1a1a1a"],
  ["#1a1a1a", "#2a2a2a"],
];

export default function Community() {
  return (
    <section id="community" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
        >
          <div>
            <p className="text-[#C1121F] text-xs font-semibold tracking-[0.4em] uppercase mb-3">
              Community
            </p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-none">
              The HOO
              <br />
              <span className="text-[#C1121F]">Movement</span>
            </h2>
          </div>
          <div className="max-w-xs">
            <p className="text-white/50 text-sm leading-relaxed">
              Join a growing community built on loyalty, discipline, accountability, and strength.
              This is more than apparel. This is a mindset.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 mt-4 text-white/50 hover:text-white text-sm font-semibold tracking-widest uppercase transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              @hoostreetco
            </a>
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
          {communityPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative aspect-square overflow-hidden cursor-pointer`}
              style={{
                background: `linear-gradient(135deg, ${gradientPairs[index][0]}, ${gradientPairs[index][1]})`,
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-4xl sm:text-5xl text-white/5 select-none">
                  HOO
                </span>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#C1121F]/0 group-hover:bg-[#C1121F]/20 transition-all duration-300 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <p className="text-white/40 text-sm mb-4">
            Tag{" "}
            <span className="text-[#C1121F] font-semibold">#HoldOurOwn</span> to be featured
          </p>
        </motion.div>
      </div>
    </section>
  );
}
