import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-3xl ${alignClasses} ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] mb-4 ${
            dark ? 'text-[#C49E4E]' : 'text-[#C49E4E]'
          }`}
        >
          <span className="w-6 h-[1.5px] bg-[#C49E4E] inline-block" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight ${
          dark ? 'text-[#FAF8F5]' : 'text-[#111111]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl ${
            dark ? 'text-[#FAF8F5]/75' : 'text-[#64615B]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
