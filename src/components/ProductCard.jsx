import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';

export default function ProductCard({ product, index = 0, onSelect }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative rounded-3xl overflow-hidden bg-[#EDE8E0] border border-[#DCD6CC] flex flex-col transition-shadow duration-500 hover:shadow-2xl"
    >
      {/* Image Container — opens architectural quick-view modal */}
      <button
        type="button"
        onClick={() => onSelect?.(product)}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#18181B] text-left cursor-pointer focus:outline-none"
      >
        <img
          src={product.image}
          alt={`${product.name} — Aikyam Group real estate`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-[#111111]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

        {/* Category Pill */}
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FAF8F5]/90 backdrop-blur-md text-[#111111] text-[11px] font-semibold uppercase tracking-wider border border-white/40">
          {product.category}
        </span>

        {/* Floating Quick View CTA */}
        <span
          aria-hidden="true"
          className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-[#C49E4E] text-[#111111] text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
        >
          Details
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>

        {/* Highlights revealed on bottom overlay */}
        <div className="absolute bottom-3 left-4 right-4 flex flex-wrap gap-1.5">
          {product.finishes.slice(0, 3).map((finish) => (
            <span
              key={finish}
              className="px-2.5 py-0.5 rounded-full bg-[#111111]/60 backdrop-blur-md text-white text-[10px] font-medium border border-white/20"
            >
              {finish}
            </span>
          ))}
        </div>
      </button>

      {/* Text Body */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <button
            type="button"
            onClick={() => onSelect?.(product)}
            className="text-left w-full flex items-center justify-between gap-2 cursor-pointer group/title"
          >
            <h3 className="font-display text-2xl font-bold text-[#111111] tracking-tight group-hover:text-[#8F6B20] transition-colors">
              {product.name}
            </h3>
            <ArrowUpRight className="w-4 h-4 text-[#5C5852] group-hover:text-[#8F6B20] transition-colors shrink-0" />
          </button>

          {product.location && (
            <p className="mt-1.5 text-xs text-[#8F6B20] font-medium flex items-center gap-1">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="truncate">{product.location}</span>
            </p>
          )}

          <p className="mt-2.5 text-sm text-[#5C5852] leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="mt-5 pt-3.5 border-t border-[#DCD6CC]/70 flex items-center justify-between text-xs font-semibold">
          <button
            type="button"
            onClick={() => onSelect?.(product)}
            className="text-[#111111] hover:text-[#8F6B20] transition-colors cursor-pointer"
          >
            View Specifications
          </button>
          <Link
            to={`/contact?service=${encodeURIComponent(product.name)}`}
            className="text-[#8F6B20] hover:text-[#111111] transition-colors"
          >
            Enquire Now →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
