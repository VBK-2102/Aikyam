import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  SearchCheck,
  Building2,
  TrendingUp,
  Play,
  Pause,
} from 'lucide-react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import Marquee from '../components/Marquee';
import ServiceCard from '../components/ServiceCard';
import ProductCard from '../components/ProductCard';
import ProjectModal from '../components/ProjectModal';
import VideoSection from '../components/VideoSection';

import { services } from '../data/services';
import { products } from '../data/products';
import { blogPosts } from '../data/blogPosts';
import { companyInfo, threePillars, testimonials } from '../data/aikyamInfo';

import heroImg from '../assets/images/aikyam/hero.webp';

const marqueePhrases = [
  'LAND PROCUREMENT',
  'LEGAL RESOLUTION',
  'PROJECT DEVELOPMENT',
  'PORTFOLIO MANAGEMENT',
  'GOVT LIAISONING',
  'FINANCE CONSULTING',
];

const offeringFilters = [
  { label: 'All Offerings', match: null },
  { label: 'Plotted Developments', match: ['Plotted Developments'] },
  { label: 'Curated Land', match: ['Curated Land'] },
  { label: 'Portfolio & Banking', match: ['Portfolio & Banking'] },
];

const processSteps = [
  {
    step: '01',
    title: 'Sourcing & Screening',
    desc: 'We evaluate land opportunities for zoning, corridor growth, and title viability before they ever become listings.',
    icon: SearchCheck,
  },
  {
    step: '02',
    title: 'Legal & Boundary Verification',
    desc: '30-year title chain searches, revenue record alignment, and physical survey & phodi boundary checks.',
    icon: ShieldCheck,
  },
  {
    step: '03',
    title: 'Approvals & Execution',
    desc: 'Navigating CLU, BMRDA/BDA/RERA sanctions, infrastructure laying, and project finance structuring.',
    icon: Building2,
  },
  {
    step: '04',
    title: 'Monitoring & Growth',
    desc: 'Ongoing land record vigilance, encroachment checks, and structured exit planning for lasting wealth.',
    icon: TrendingUp,
  },
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('All Offerings');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isHeroPlaying, setIsHeroPlaying] = useState(true);
  const [heroVideoFailed, setHeroVideoFailed] = useState(false);
  const heroVideoRef = useRef(null);

  const toggleHeroVideo = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsHeroPlaying(true);
    } else {
      video.pause();
      setIsHeroPlaying(false);
    }
  };

  useEffect(() => {
    document.title = 'Aikyam Group | Real Estate Solutions That Move You Forward';
  }, []);

  const currentFilterObj = offeringFilters.find((f) => f.label === activeFilter);
  const filteredProducts = currentFilterObj?.match
    ? products.filter((p) => currentFilterObj.match.includes(p.category))
    : products;

  return (
    <div className="bg-[#FAF8F5] text-[#111111]">
      {/* SECTION 1: FULL-BLEED VIDEO HERO EXPERIENCE */}
      <section className="relative min-h-[92vh] flex items-center pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden bg-[#111111]">
        {/* Full-Bleed Background Video */}
        <div className="absolute inset-0 z-0">
          {!heroVideoFailed ? (
            <video
              ref={heroVideoRef}
              src="/videos/video.mp4"
              poster={heroImg}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onError={() => setHeroVideoFailed(true)}
              aria-label="Aikyam Group real estate showcase reel"
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={heroImg}
              alt="Residential landscape associated with Aikyam Group developments"
              className="w-full h-full object-cover"
            />
          )}
          {/* Editorial Dark Scrim for Text Legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#111111]/88 via-[#111111]/62 to-[#111111]/30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-[#111111]/35"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
          <div className="max-w-3xl space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F5]"
            >
              <span className="w-2 h-2 rounded-full bg-[#C49E4E] animate-pulse" />
              {companyInfo.tagline}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl xl:text-[68px] font-extrabold leading-[0.98] tracking-tight text-[#FAF8F5]"
            >
              REAL ESTATE SOLUTIONS <br />
              THAT MOVE YOU <span className="text-[#C49E4E]">FORWARD.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#FAF8F5]/82 leading-relaxed max-w-2xl"
            >
              {companyInfo.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Button to="/contact" size="lg" variant="primary" icon={ArrowRight}>
                Enquire Now
              </Button>
              <Button
                href="#projects"
                size="lg"
                variant="outline"
                className="!border-white/30 !text-[#FAF8F5] hover:!bg-white/15"
              >
                View Projects
              </Button>
            </motion.div>

            {/* Capability Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="pt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#FAF8F5]/80"
            >
              {[
                'Land Procurement',
                'Project Development',
                'Land Legal Resolution',
                'Portfolio Management',
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C49E4E]" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Subtle Video Playback Control */}
        {!heroVideoFailed && (
          <button
            type="button"
            onClick={toggleHeroVideo}
            aria-label={isHeroPlaying ? 'Pause hero video' : 'Play hero video'}
            className="absolute bottom-6 right-6 z-10 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#111111]/65 backdrop-blur-md border border-white/15 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F5] hover:bg-[#111111]/90 transition-colors cursor-pointer"
          >
            {isHeroPlaying ? (
              <Pause className="w-3 h-3 text-[#C49E4E]" />
            ) : (
              <Play className="w-3 h-3 text-[#C49E4E]" />
            )}
            <span>{isHeroPlaying ? 'Pause Reel' : 'Play Reel'}</span>
          </button>
        )}
      </section>

      {/* SECTION 2: ANIMATED MARQUEE */}
      <Marquee items={marqueePhrases} />

      {/* SECTION 3: WHAT WE OFFER (SERVICES) */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Our Services"
              title={
                <>
                  UNLOCKING THE TRUE VALUE OF{' '}
                  <span className="font-editorial italic font-normal text-[#C49E4E]">
                    REAL ESTATE.
                  </span>
                </>
              }
              subtitle="We work with landowners, developers, and investors across the entire land lifecycle—combining legal strength, financial discipline, and development execution."
            />
            <Button to="/about" variant="outline" icon={ArrowUpRight}>
              About Aikyam Group
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: DEVELOPMENTS & CURATED LAND SHOWCASE */}
      <section id="projects" className="py-20 sm:py-28 bg-[#EDE8E0]/55 border-y border-[#DCD6CC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <SectionHeading
              eyebrow="Projects & Land Assets"
              title="CRAFTED FOR LEGACY & GROWTH."
              subtitle="Explore our BDA, BMRDA, and RERA approved plotted developments alongside curated land investment mandates in Bengaluru."
            />

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {offeringFilters.map((filter) => {
                const active = activeFilter === filter.label;
                return (
                  <button
                    key={filter.label}
                    type="button"
                    onClick={() => setActiveFilter(filter.label)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${active
                        ? 'bg-[#111111] text-[#FAF8F5] shadow-sm'
                        : 'bg-[#FAF8F5] text-[#64615B] border border-[#DCD6CC] hover:border-[#111111] hover:text-[#111111]'
                      }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* HAND PICKED PROJECTS FOR YOU */}
      <section className="py-20 sm:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111]">
              Hand picked projects for you
            </h2>
            <div className="w-12 h-[3px] bg-[#C49E4E] mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {products.slice(0, 3).map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                onClick={() => setSelectedProject(project)}
                className="group rounded-2xl overflow-hidden bg-white border border-[#DCD6CC] shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#EDE8E0]">
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#8F6B20]">
                      {project.finishes.slice(0, 2).join(' • ')}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#111111] mt-1 group-hover:text-[#8F6B20] transition-colors">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#5C5852] leading-relaxed">
                      in {project.location}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#111111]/80">
                      {project.category}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#EDE8E0] text-[11px] text-[#5C5852]">
                    Marketed By: <span className="font-semibold text-[#111111]">Aikyam Group</span>
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* NEWLY ADDED BLOGS */}
      <section className="py-20 sm:py-24 bg-[#EDE8E0]/45 border-t border-[#DCD6CC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111]">
              Newly Added Blogs
            </h2>
            <div className="w-12 h-[3px] bg-[#C49E4E] mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {blogPosts.map((post, idx) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="group rounded-2xl overflow-hidden bg-white border border-[#DCD6CC] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <Link to={`/blog/${post.slug}`} className="flex flex-col h-full">
                  <div className="aspect-[16/10] overflow-hidden bg-[#EDE8E0]">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#111111] leading-snug group-hover:text-[#8F6B20] transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#5C5852] leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#EDE8E0] flex items-center gap-2 text-xs text-[#5C5852]">
                      <Calendar className="w-3.5 h-3.5 text-[#8F6B20]" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button to="/blog" variant="outline" icon={ArrowRight}>
              View All Insights
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 5: THREE PILLARS */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Foundation"
            title="BUILDING SUCCESS ON THREE PILLARS."
            subtitle="We build lasting value through a proven framework anchored in three core principles."
            align="center"
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {threePillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-3xl bg-[#EDE8E0]/60 border border-[#DCD6CC] p-8 flex flex-col justify-between transition-all duration-300 hover:bg-[#111111] hover:text-[#FAF8F5] group"
              >
                <div>
                  <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#C49E4E]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl font-bold mt-4 group-hover:text-white transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#64615B] group-hover:text-white/75 leading-relaxed transition-colors">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CLIENT TESTIMONIALS */}
      <section className="py-16 sm:py-20 bg-[#EDE8E0] border-y border-[#DCD6CC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Client Perspectives"
            title="WHAT OUR CUSTOMERS SAY."
            align="center"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <motion.figure
                key={item.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="rounded-3xl bg-[#FAF8F5] border border-[#DCD6CC] p-7 flex flex-col justify-between shadow-xs"
              >
                <blockquote className="text-sm sm:text-base text-[#111111] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 pt-4 border-t border-[#DCD6CC] flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-[#111111]">
                    {item.name}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C49E4E]">
                    {item.role}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: HOW IT WORKS */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Process"
            title="FROM LAND TO LEGACY."
            subtitle="A disciplined four-stage lifecycle built for landowners, developers, and HNI families."
            className="mb-14"
          />

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[1px] bg-[#DCD6CC]"
            />

            {processSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.09 }}
                  className="relative rounded-3xl bg-[#EDE8E0]/65 border border-[#DCD6CC] p-7 flex flex-col justify-between hover:bg-[#EDE8E0] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="relative z-10 w-11 h-11 rounded-2xl bg-[#111111] text-[#FAF8F5] flex items-center justify-center shadow-sm">
                        <Icon className="w-5 h-5 text-[#C49E4E]" />
                      </span>
                      <span className="font-display text-3xl font-extrabold text-[#111111]/15">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#111111]">
                      {item.step} — {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#64615B] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: CURATED LAND & ADVISORY SHOWCASE */}
      <VideoSection />

      {/* SECTION 9: FINAL CTA */}
      <section className="py-20 sm:py-28 bg-grain">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="rounded-[2.5rem] bg-[#EDE8E0] border border-[#DCD6CC] px-6 py-14 sm:px-14 sm:py-20 shadow-sm"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C49E4E] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {companyInfo.legalOfficeName} • Bengaluru
            </span>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold leading-[1.02] tracking-tight text-[#111111]">
              LET&apos;S DISCUSS YOUR NEXT <br />
              <span className="text-[#C49E4E]">REAL ESTATE PROJECT.</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#64615B] max-w-2xl mx-auto leading-relaxed">
              Ready to find your property or need advice on land investment, title
              resolution, or development? {companyInfo.enquiryPromise}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button to="/contact" size="lg" variant="primary" icon={ArrowRight}>
                Enquire Now
              </Button>
              <Button href={`tel:${companyInfo.phoneTel}`} size="lg" variant="outline">
                Call {companyInfo.phoneDisplay}
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
