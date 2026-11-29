import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  SearchCheck,
  Building2,
  TrendingUp,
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
import { companyInfo, threePillars, testimonials } from '../data/aikyamInfo';

import heroImg from '../assets/images/aikyam/hero.webp';
import emeraldImg from '../assets/images/aikyam/emerald.webp';
import royalImg from '../assets/images/aikyam/royal.webp';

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

  useEffect(() => {
    document.title = 'Aikyam Group | Real Estate Solutions That Move You Forward';
  }, []);

  const currentFilterObj = offeringFilters.find((f) => f.label === activeFilter);
  const filteredProducts = currentFilterObj?.match
    ? products.filter((p) => currentFilterObj.match.includes(p.category))
    : products;

  return (
    <div className="bg-[#FAF8F5] text-[#111111]">
      {/* SECTION 1: HERO EXPERIENCE */}
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden bg-grain">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#C49E4E]/10 blur-3xl pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-7 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#EDE8E0] border border-[#DCD6CC] text-xs font-semibold uppercase tracking-[0.18em] text-[#111111]"
              >
                <span className="w-2 h-2 rounded-full bg-[#C49E4E] animate-pulse" />
                {companyInfo.tagline}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl sm:text-6xl xl:text-[64px] font-extrabold leading-[0.98] tracking-tight text-[#111111]"
              >
                REAL ESTATE SOLUTIONS <br />
                THAT MOVE YOU <span className="text-[#C49E4E]">FORWARD.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="text-base sm:text-lg text-[#64615B] leading-relaxed max-w-xl"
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
                <Button href="#projects" size="lg" variant="outline">
                  View Projects
                </Button>
              </motion.div>

              {/* Capability Highlights */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.34 }}
                className="pt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#64615B]"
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

            {/* Layered Visual Composition */}
            <div className="lg:col-span-6 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="relative rounded-[2rem] overflow-hidden border border-[#DCD6CC] shadow-2xl aspect-[16/11] bg-[#EDE8E0]">
                  <img
                    src={heroImg}
                    alt="Residential landscape associated with Aikyam Group developments"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#111111]/25 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating Secondary Card - Bottom Left */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:block absolute -bottom-6 -left-6 w-48 md:w-56 rounded-2xl overflow-hidden border-2 border-[#FAF8F5] shadow-xl bg-[#FAF8F5]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={emeraldImg}
                      alt="Aikyam Emerald Grove plotted development"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3 bg-[#FAF8F5]">
                    <p className="font-display text-xs font-bold text-[#111111]">
                      Aikyam Emerald Grove
                    </p>
                    <p className="text-[11px] text-[#64615B]">Kanakapura Main Rd, Bengaluru</p>
                  </div>
                </motion.div>

                {/* Floating Badge - Top Right */}
                <motion.div
                  animate={{ y: [0, 7, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                  className="hidden sm:flex items-center gap-3 absolute -top-5 -right-3 md:-right-5 px-4 py-3 rounded-2xl bg-[#111111] text-[#FAF8F5] shadow-xl border border-white/10"
                >
                  <div className="w-9 h-9 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={royalImg}
                      alt="Aikyam Royal Residence"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-display text-xs font-bold">Aikyam Royal Residence</p>
                    <p className="text-[11px] text-white/65">JP Nagar 9th Phase • BDA Approved</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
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
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      active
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
