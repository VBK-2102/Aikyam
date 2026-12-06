import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Button from './Button';
import { companyInfo } from '../data/aikyamInfo';
import aikyamLogo from '../assets/images/aikyam-logo.png';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const headerBg =
    scrolled || !isHome || mobileOpen
      ? 'bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#DCD6CC] py-3.5 shadow-xs'
      : 'bg-[#FAF8F5]/88 backdrop-blur-md border-b border-[#DCD6CC]/60 py-4';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${headerBg}`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center group focus:outline-none"
            aria-label="Aikyam Group Home"
          >
            <img
              src={aikyamLogo}
              alt="Aikyam Group"
              className="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#111111] font-semibold'
                      : 'text-[#64615B] hover:text-[#111111]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C49E4E] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button to="/contact" size="sm" variant="primary" icon={ArrowUpRight}>
                Enquire Now
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden w-10 h-10 rounded-full border border-[#DCD6CC] bg-[#FAF8F5] flex items-center justify-center text-[#111111] hover:border-[#111111] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 bg-[#FAF8F5] pt-24 pb-8 px-6 flex flex-col justify-between md:hidden overflow-y-auto"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + idx * 0.05 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-4 border-b border-[#DCD6CC] font-display text-3xl font-bold tracking-tight ${
                        isActive ? 'text-[#C49E4E]' : 'text-[#111111]'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-6 h-6 opacity-50" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="pt-8 space-y-5">
              <Button to="/contact" size="lg" className="w-full" icon={ArrowUpRight}>
                Enquire Now
              </Button>
              <div className="text-sm text-[#64615B] space-y-1">
                <p className="uppercase tracking-widest text-[11px] font-semibold mb-1">
                  Bengaluru Office
                </p>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="block text-[#111111] font-medium hover:text-[#C49E4E] transition-colors"
                >
                  {companyInfo.email}
                </a>
                <a
                  href={`tel:${companyInfo.phoneTel}`}
                  className="block text-[#111111] font-medium hover:text-[#C49E4E] transition-colors"
                >
                  {companyInfo.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
