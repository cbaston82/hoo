"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const products = [
  { id: 1, name: "HOO Classic Tee", price: "$42", tag: "Bestseller" },
  { id: 2, name: "Hold Our Own Hoodie", price: "$89", tag: "New" },
  { id: 3, name: "HOO Joggers", price: "$65", tag: null },
  { id: 4, name: "HOO Statement Cap", price: "$38", tag: "Limited" },
];

function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
      className="group"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-[#2a2a2a]">
        <Image
          src="/hoo-tee.png"
          alt={product.name}
          fill
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Tag */}
        {product.tag && (
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-[#C1121F] text-white text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1">
              {product.tag}
            </span>
          </div>
        )}

        {/* Hover overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-black/50 flex items-end p-4 transition-opacity duration-300 z-10"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 bg-[#C1121F] text-white text-xs font-semibold tracking-[0.2em] uppercase"
          >
            Add to Cart
          </motion.button>
        </motion.div>
      </div>

      {/* Product info */}
      <div className="flex items-start justify-between">
        <h3 className="text-sm font-semibold text-white group-hover:text-[#C1121F] transition-colors duration-200">
          {product.name}
        </h3>
        <span className="text-sm font-bold text-white">{product.price}</span>
      </div>

      {/* Mobile Add to Cart */}
      <button className="sm:hidden mt-3 w-full py-2.5 bg-[#C1121F] text-white text-xs font-semibold tracking-widest uppercase">
        Add to Cart
      </button>
    </motion.div>
  );
}

export default function FeaturedCollection() {
  return (
    <section id="collection" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <p className="text-[#C1121F] text-xs font-semibold tracking-[0.4em] uppercase mb-3">
              The Collection
            </p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-none">
              Featured Pieces
            </h2>
          </div>
          <a
            href="#"
            className="text-sm font-semibold tracking-widest uppercase text-white/50 hover:text-white transition-colors duration-200 border-b border-white/20 hover:border-white pb-0.5 self-start sm:self-auto"
          >
            View All
          </a>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
