import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative rounded-3xl overflow-hidden bg-[#EDE8E0] border border-[#DCD6CC] flex flex-col transition-shadow duration-500 hover:shadow-2xl"
    >
      <Link
        to={`/contact?service=${encodeURIComponent(product.name)}`}
        className="flex flex-col h-full focus:outline-none"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#18181B]">
          <img
            src={product.image}
            alt={`${product.name} — Aikyam Group real estate`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-[#111111]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

          {/* Category Pill */}
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FAF8F5]/90 backdrop-blur-sm text-[#111111] text-[11px] font-semibold uppercase tracking-wider">
            {product.category}
          </span>

          {/* Floating Arrow CTA */}
          <span
            aria-hidden="true"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#C49E4E] text-white flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
          >
            <ArrowUpRight className="w-4 h-4" />
          </span>

          {/* Highlights revealed on bottom overlay */}
          <div className="absolute bottom-3 left-4 right-4 flex flex-wrap gap-1.5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            {product.finishes.map((finish) => (
              <span
                key={finish}
                className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md text-white text-[10px] font-medium border border-white/20"
              >
                {finish}
              </span>
            ))}
          </div>
        </div>

        {/* Text Body */}
        <div className="p-6 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-[#111111] tracking-tight group-hover:text-[#C49E4E] transition-colors">
                {product.name}
              </h3>
              <ArrowUpRight className="w-4 h-4 text-[#64615B] group-hover:text-[#C49E4E] transition-colors shrink-0" />
            </div>
            <p className="mt-2 text-sm text-[#64615B] leading-relaxed">
              {product.description}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#DCD6CC]/70 flex items-center justify-between text-xs font-semibold text-[#111111]">
            <span>Verified &amp; Compliant</span>
            <span className="text-[#C49E4E]">Enquire Now →</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
