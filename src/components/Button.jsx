import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  icon: Icon,
}) {
  const baseClasses =
    'group relative inline-flex items-center justify-center gap-2.5 font-semibold tracking-tight rounded-full transition-colors duration-300 cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49E4E] focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-[#C49E4E] text-[#111111] hover:bg-[#B08A3B]',
    dark: 'bg-[#111111] text-[#FAF8F5] hover:bg-[#27272A]',
    outline:
      'bg-transparent text-[#111111] border border-[#111111]/25 hover:border-[#111111] hover:bg-[#111111] hover:text-[#FAF8F5]',
    outlineLight:
      'bg-transparent text-[#FAF8F5] border border-[#FAF8F5]/30 hover:border-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#111111]',
    ghost: 'bg-[#EDE8E0] text-[#111111] hover:bg-[#E2DBD0]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {Icon && (
          <Icon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </span>
    </>
  );

  if (to) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="inline-block"
      >
        <Link to={to} className={classes}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        href={href}
        className={classes}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {content}
    </motion.button>
  );
}
