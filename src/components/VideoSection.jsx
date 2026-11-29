import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Sparkles, ArrowUpRight } from 'lucide-react';
import Button from './Button';
import banner1 from '../assets/images/aikyam/service-banner-1.webp';
import banner2 from '../assets/images/aikyam/service-banner-2.webp';
import banner3 from '../assets/images/aikyam/service-banner-3.webp';
import banner4 from '../assets/images/aikyam/service-banner-4.webp';

const storyFrames = [
  {
    id: '01',
    label: 'Sourcing & Screening',
    caption: 'Every parcel is filtered, verified, and evaluated before it reaches an investor.',
    image: banner3,
  },
  {
    id: '02',
    label: 'Title & Boundary Verification',
    caption: 'Resolving broken title chains, BDA/KIADB notifications, and survey phodi.',
    image: banner1,
  },
  {
    id: '03',
    label: 'Project Development & RERA',
    caption: 'Master-planned villa plot communities with concrete roads and underground utilities.',
    image: banner2,
  },
  {
    id: '04',
    label: 'Post-Purchase Monitoring',
    caption: 'Continuous land record checks and boundary vigilance long after registration.',
    image: banner4,
  },
];

export default function VideoSection({ videoSrc = null }) {
  const [activeFrame, setActiveFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(!videoSrc);

  useEffect(() => {
    if (!isPlaying || (!videoFailed && videoSrc)) return;
    const timer = setInterval(() => {
      setActiveFrame((prev) => (prev + 1) % storyFrames.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPlaying, videoFailed, videoSrc]);

  const current = storyFrames[activeFrame];

  return (
    <section className="relative py-20 sm:py-28 bg-[#111111] text-[#FAF8F5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C49E4E]">
              <Sparkles className="w-3.5 h-3.5" />
              Curated Land &amp; Advisory
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">
              CLEAN LAND, CLEAR DEALS &amp;{' '}
              <span className="font-editorial italic font-normal text-[#C49E4E]">
                CONFIDENT GROWTH.
              </span>
            </h2>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg leading-relaxed">
              Anyone can close a deal. Very few stay involved after registration papers
              are signed. We combine legal strength, financial discipline, and ongoing
              land-record vigilance.
            </p>

            {/* Interactive Frame Switcher */}
            <div className="space-y-2.5 pt-2">
              {storyFrames.map((frame, idx) => {
                const active = idx === activeFrame;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => {
                      setActiveFrame(idx);
                      setIsPlaying(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer ${
                      active
                        ? 'bg-white/10 border-[#C49E4E] text-white'
                        : 'bg-white/[0.03] border-white/10 text-white/65 hover:bg-white/[0.07] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-display text-xs font-bold text-[#C49E4E]">
                        {frame.id}
                      </span>
                      <span className="font-medium text-sm">{frame.label}</span>
                    </div>
                    {active && (
                      <span className="w-2 h-2 rounded-full bg-[#C49E4E] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <Button to="/contact" variant="primary" size="lg" icon={ArrowUpRight}>
                Speak With Our Advisors
              </Button>
            </div>
          </div>

          {/* Right Visual Showcase Container */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-white/15 bg-[#18181B] shadow-2xl">
              {videoSrc && !videoFailed ? (
                <video
                  src={videoSrc}
                  poster={banner1}
                  autoPlay
                  muted
                  loop
                  playsInline
                  onError={() => setVideoFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0.3, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={current.image}
                      alt={current.label}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-[#111111]/20 pointer-events-none" />

              {/* Reel Controls & Caption */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div className="max-w-md">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C49E4E]">
                    Stage {current.id} / 04
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                    {current.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-1">
                    {current.caption}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause showcase reel' : 'Play showcase reel'}
                  className="w-11 h-11 rounded-full bg-[#FAF8F5] text-[#111111] flex items-center justify-center hover:bg-[#C49E4E] hover:text-white transition-colors shrink-0 cursor-pointer shadow-lg"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
