import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Eye,
  ShieldCheck,
  Building2,
  MapPin,
  Mail,
  Phone,
} from 'lucide-react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import VideoSection from '../components/VideoSection';
import { services } from '../data/services';
import { companyInfo, coreValues } from '../data/aikyamInfo';

import aboutPageImg from '../assets/images/aikyam/about-page.webp';
import aboutMainImg from '../assets/images/aikyam/about-main.webp';
import aboutOverlayImg from '../assets/images/aikyam/about-overlay.webp';
import missionImg from '../assets/images/aikyam/mission.webp';
import approachImg from '../assets/images/aikyam/approach.webp';
import emeraldImg from '../assets/images/aikyam/emerald.webp';
import royalImg from '../assets/images/aikyam/royal.webp';

const processTimeline = [
  {
    step: '01',
    title: 'Due Diligence',
    desc: 'Tracing 30-year title chains, encumbrance certificates, and revenue records.',
  },
  {
    step: '02',
    title: 'Legal & Approvals',
    desc: 'Resolving acquisition notices, CLU conversion, phodi, and RERA filings.',
  },
  {
    step: '03',
    title: 'Execution',
    desc: 'Master planning, infrastructure development, and capital structuring.',
  },
  {
    step: '04',
    title: 'Vigilance',
    desc: 'Ongoing boundary monitoring, asset reporting, and structured exit support.',
  },
];

export default function About() {
  useEffect(() => {
    document.title = 'About Aikyam Group — Clean Land, Clear Deals & Confident Growth';
  }, []);

  return (
    <div className="bg-[#FAF8F5] text-[#111111]">
      {/* HERO SECTION */}
      <section className="pt-32 pb-16 sm:pb-24 bg-grain">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C49E4E] mb-5"
              >
                <span className="w-6 h-[1.5px] bg-[#C49E4E]" />
                About Aikyam Group
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl sm:text-6xl font-extrabold leading-[0.98] tracking-tight"
              >
                CLEAN LAND, CLEAR DEALS &amp;{' '}
                <span className="text-[#C49E4E]">CONFIDENT GROWTH.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="mt-6 text-lg sm:text-xl text-[#64615B] max-w-2xl leading-relaxed"
              >
                Your Trusted Partner for Crafting Land &amp; Creating Value across
                Bengaluru and Karnataka.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="rounded-[2rem] overflow-hidden border border-[#DCD6CC] shadow-2xl aspect-square max-w-md mx-auto bg-[#EDE8E0]">
                <img
                  src={aboutPageImg}
                  alt="Aikyam Group leadership"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-16 sm:py-24 border-t border-[#DCD6CC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Who We Are"
                title="THE STORY OF AIKYAM."
              />
            </div>
            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#64615B] leading-relaxed">
              <p className="text-[#111111] font-medium">
                AIKYAM GROUP is a real estate company that helps turn land into clear,
                safe, and valuable assets. We work with landowners, developers, and
                investors across the land lifecycle—from procurement and legal
                resolution to project development and portfolio management.
              </p>
              <p>
                Our focus is on clear ownership, proper approvals, and practical
                execution, so that land is ready to use, easy to sell, and valuable over
                time. AIKYAM works both as a developer of premium villa plot communities
                and as a trusted partner for complex land and capital mandates, where
                precision, compliance, and accountability are critical.
              </p>
              <p>
                AIKYAM was founded to solve a common problem in Indian real estate—good
                land that cannot move forward because of legal issues, regulatory
                delays, or unclear ownership. We bring legal strength, financial
                discipline, and development expertise together under one roof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="py-16 sm:py-24 bg-[#EDE8E0] border-y border-[#DCD6CC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl bg-[#111111] text-[#FAF8F5] p-8 sm:p-12 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#C49E4E] flex items-center justify-center mb-6">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C49E4E]">
                  Our Vision For The Future
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2">
                  Our Vision
                </h2>
                <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed">
                  To be India&apos;s most trusted real estate partner — crafting premium
                  sustainable living communities and creating secure, high-value land
                  opportunities that build enduring prosperity for families, investors,
                  and developers.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-3xl bg-[#FAF8F5] border border-[#DCD6CC] text-[#111111] p-8 sm:p-12 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#111111] flex items-center justify-center mb-6">
                  <Compass className="w-6 h-6 text-[#C49E4E]" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C49E4E]">
                  Our Mission To Simplify Property
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2">
                  Our Mission
                </h2>
                <p className="mt-4 text-base sm:text-lg text-[#64615B] leading-relaxed">
                  To simplify real estate for landowners, developers, and investors by
                  delivering clarity, compliance, and confidence at every step—from
                  legally strong procurement to sustainable villa plot communities.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Core Values"
            title={
              <>
                PRINCIPLES BEHIND EVERY{' '}
                <span className="font-editorial italic font-normal text-[#C49E4E]">
                  TRANSACTION.
                </span>
              </>
            }
            subtitle="Every engagement—from title reconstruction to community development—is guided by five core commitments."
            className="mb-14"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="rounded-3xl bg-[#EDE8E0]/60 border border-[#DCD6CC] p-7 hover:bg-[#EDE8E0] transition-colors"
              >
                <span className="font-display text-xs font-bold text-[#C49E4E]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-xl font-bold text-[#111111] mt-3">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#64615B] leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STRATEGIC APPROACH & BENGALURU OFFICE */}
      <section className="py-20 sm:py-24 bg-[#111111] text-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Strategic Approach"
                title="LEGAL STRENGTH. FINANCIAL DISCIPLINE."
                subtitle="We combine legal strength, financial discipline, and development expertise to transform land into secure, sustainable, and high-value assets."
                dark
              />
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5">
                  <ShieldCheck className="w-5 h-5 text-[#C49E4E] mb-3" />
                  <h3 className="font-display text-lg font-bold">Regulatory Clarity</h3>
                  <p className="mt-1.5 text-xs text-white/70 leading-relaxed">
                    Experience across BDA, KIADB, BMRDA, RERA, and Karnataka revenue
                    departments.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5">
                  <Building2 className="w-5 h-5 text-[#C49E4E] mb-3" />
                  <h3 className="font-display text-lg font-bold">Bengaluru Office</h3>
                  <p className="mt-1.5 text-xs text-white/70 leading-relaxed">
                    {companyInfo.legalOfficeName}, {companyInfo.addressLine}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-white/80 pt-2">
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#C49E4E] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C49E4E]" />
                  {companyInfo.email}
                </a>
                <a
                  href={`tel:${companyInfo.phoneTel}`}
                  className="inline-flex items-center gap-2 hover:text-[#C49E4E] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C49E4E]" />
                  {companyInfo.phoneDisplay}
                </a>
                <span className="inline-flex items-center gap-2 text-white/60">
                  <MapPin className="w-4 h-4 text-[#C49E4E]" />
                  Bengaluru, Karnataka
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/15 aspect-[4/3]">
                <img
                  src={approachImg}
                  alt="Approach to land, capital, and development"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR SERVICES OVERVIEW */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Capabilities"
            title="OUR SERVICES OVERVIEW."
            subtitle="End-to-end land procurement, legal resolution, project development, liaisoning, finance, and HNI portfolio advisory."
            className="mb-14"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* OUR PROCESS TIMELINE */}
      <section className="py-16 sm:py-24 bg-[#EDE8E0]/60 border-y border-[#DCD6CC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Workflow"
            title="DUE DILIGENCE TO LONG-HORIZON VIGILANCE."
            align="center"
            className="mb-14"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processTimeline.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-3xl bg-[#FAF8F5] border border-[#DCD6CC] p-6"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#C49E4E] text-white font-display text-sm font-bold mb-4">
                  {item.step}
                </span>
                <h3 className="font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-[#64615B] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VISUAL GALLERY */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Developments & Landscapes"
            title="SPACES BUILT TO ENDURE."
            className="mb-10"
          />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-7 rounded-3xl overflow-hidden aspect-[16/10] border border-[#DCD6CC]">
              <img
                src={emeraldImg}
                alt="Aikyam Emerald Grove plotted development"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="md:col-span-5 rounded-3xl overflow-hidden aspect-[16/10] md:aspect-auto border border-[#DCD6CC]">
              <img
                src={aboutMainImg}
                alt="Aikyam Group land and community work"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="md:col-span-5 rounded-3xl overflow-hidden aspect-[16/10] border border-[#DCD6CC]">
              <img
                src={missionImg}
                alt="Aikyam Group vision for land and communities"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="md:col-span-7 rounded-3xl overflow-hidden aspect-[16/10] border border-[#DCD6CC]">
              <img
                src={royalImg}
                alt="Aikyam Royal Residence villa plot community"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
          <img src={aboutOverlayImg} alt="" className="hidden" aria-hidden="true" />
        </div>
      </section>

      {/* ADVISORY SHOWCASE */}
      <VideoSection />

      {/* FINAL CTA */}
      <section className="py-20 sm:py-28 bg-grain">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.04]">
            UNLOCK THE TRUE VALUE OF{' '}
            <span className="text-[#C49E4E]">YOUR REAL ESTATE.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#64615B] max-w-xl mx-auto">
            Speak with our Bengaluru advisory team about land procurement, legal
            resolution, or plotted developments.
          </p>
          <div className="mt-8">
            <Button to="/contact" size="lg" variant="primary" icon={ArrowRight}>
              Work With Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
