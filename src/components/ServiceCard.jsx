import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';

export default function ServiceCard({ service, index = 0 }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative rounded-3xl overflow-hidden bg-[#EDE8E0] border border-[#DCD6CC] flex flex-col justify-between transition-shadow duration-500 hover:shadow-xl ${service.span || ''}`}
    >
      {/* Image Header */}
      <div className="relative h-60 sm:h-72 overflow-hidden bg-[#111111]">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/65 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FAF8F5]/90 backdrop-blur-sm text-[#111111] font-display text-xs font-bold tracking-wider">
          {service.id}
        </span>
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
          {service.capabilities.map((cap) => (
            <span
              key={cap}
              className="px-2.5 py-1 rounded-full bg-[#111111]/70 backdrop-blur-sm text-[#FAF8F5] text-[11px] font-medium"
            >
              {cap}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#111111] tracking-tight group-hover:text-[#C49E4E] transition-colors">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm sm:text-base text-[#64615B] leading-relaxed">
            {service.shortDesc}
          </p>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="pt-3 text-sm text-[#111111]/85 leading-relaxed border-t border-[#DCD6CC] mt-4">
                  {service.fullDesc}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6 pt-4 border-t border-[#DCD6CC]/80 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#111111] hover:text-[#C49E4E] transition-colors cursor-pointer"
          >
            {expanded ? (
              <>
                <Minus className="w-3.5 h-3.5" /> Show Less
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" /> Learn More
              </>
            )}
          </button>

          <Link
            to={`/contact?service=${encodeURIComponent(service.title)}`}
            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#C49E4E] hover:text-[#111111] transition-colors"
          >
            Enquire
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
