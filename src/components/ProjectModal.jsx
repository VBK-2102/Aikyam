import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, CheckCircle2, Compass, ArrowRight } from 'lucide-react';
import Button from './Button';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111111]/75 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#FAF8F5] border border-[#DCD6CC] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FAF8F5]/90 backdrop-blur-md border border-[#DCD6CC] text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid md:grid-cols-12">
              {/* Image Side */}
              <div className="md:col-span-5 relative min-h-[260px] bg-[#111111]">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#C49E4E] text-[#111111] text-[11px] font-bold uppercase tracking-wider mb-2">
                    {project.category}
                  </span>
                  <p className="text-xs text-white/85 flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C49E4E] shrink-0 mt-0.5" />
                    <span>{project.location}</span>
                  </p>
                </div>
              </div>

              {/* Details Side */}
              <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F6B20]">
                    {project.tagline}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-display text-3xl sm:text-4xl font-bold text-[#111111] mt-1"
                  >
                    {project.name}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#5C5852] leading-relaxed">
                    {project.overview}
                  </p>
                </div>

                {/* Approval & Spec Badges */}
                <div className="flex flex-wrap gap-2">
                  {project.finishes.map((badge) => (
                    <span
                      key={badge}
                      className="px-3 py-1 rounded-full bg-[#EDE8E0] border border-[#DCD6CC] text-xs font-semibold text-[#111111]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Infrastructure & Highlights */}
                {project.amenities && (
                  <div>
                    <h4 className="font-display text-lg font-bold text-[#111111] mb-2.5">
                      Key Highlights &amp; Infrastructure
                    </h4>
                    <ul className="space-y-2">
                      {project.amenities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#5C5852]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C49E4E] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Nearby Landmarks */}
                {project.landmarks && (
                  <div className="pt-2 border-t border-[#DCD6CC]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5852] mb-2 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-[#C49E4E]" />
                      Connectivity &amp; Nearby
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.landmarks.map((lm) => (
                        <span
                          key={lm}
                          className="text-xs text-[#111111] bg-[#FAF8F5] border border-[#DCD6CC] px-2.5 py-1 rounded-lg"
                        >
                          {lm}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Button
                    to={`/contact?service=${encodeURIComponent(project.name)}`}
                    variant="primary"
                    icon={ArrowRight}
                  >
                    Schedule a Site Visit / Enquire
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
