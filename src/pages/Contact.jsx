import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { companyInfo } from '../data/aikyamInfo';

const serviceOptions = [
  'Land Legal Resolution',
  'Project Development & Execution',
  'Land Procurement & Aggregation',
  'Portfolio Management for HNIs',
  'Government Liaison & Approvals',
  'Project Finance Consulting',
  'Curated Land Investments',
  'Aikyam Emerald Grove / Royal Residence',
  'Other',
];

const timelineOptions = [
  'Immediate (Within 30 days)',
  '1 – 3 Months',
  '3 – 6 Months',
  'Long-Term Advisory',
];

const faqs = [
  {
    q: 'What types of real estate services does Aikyam Group provide?',
    a: 'We work across the land lifecycle: Land Procurement & Aggregation, Land Legal Resolution, Project Development & Execution, Portfolio Management for HNIs, Government Liaison & Approvals, Project Finance Consulting, and Curated Land Investments.',
  },
  {
    q: 'Can you help resolve disputed land titles or BDA/KIADB notifications?',
    a: 'Yes. Our legal resolution team handles 30-year title reconstruction, acquisition notification assessments (BDA, KIADB), litigation strategy, revenue record updates (RTC, mutation, khatha), and survey & phodi boundary corrections.',
  },
  {
    q: 'What plotted developments are currently offered by Aikyam Group?',
    a: 'Our featured developments include Aikyam Emerald Grove (BMRDA & RERA approved plotted development on Kanakapura Main Road, Bengaluru) and Aikyam Royal Residence (BDA & GBA approved uber-luxury villa plots in JP Nagar 9th Phase, Bengaluru).',
  },
  {
    q: 'How does Curated Land Investments differ from a standard broker?',
    a: 'Every parcel is filtered, verified for 30-year title clarity and physical boundaries, modeled for realistic yield and capital appreciation, and monitored post-purchase—rather than acting as a public inventory dump.',
  },
  {
    q: 'Do you assist developers with project finance and approvals?',
    a: 'Yes. We assist with Change of Land Use (CLU), municipal plan sanctions, RERA registration, and structuring construction finance, debt syndication, or joint development (JDA) capital.',
  },
  {
    q: 'How can we schedule a consultation with your Bengaluru office?',
    a: `Submit the enquiry form on this page, email ${companyInfo.email}, or call ${companyInfo.phoneDisplay}. Our team responds within 24 hours.`,
  },
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service');

  const initialService = serviceOptions.includes(preselectedService)
    ? preselectedService
    : preselectedService
      ? 'Curated Land Investments'
      : '';

  const [formData, setFormData] = useState({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    service: initialService,
    locationOrExtent: '',
    timeline: '',
    message:
      preselectedService && !serviceOptions.includes(preselectedService)
        ? `Interested in: ${preselectedService}`
        : '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    document.title = 'Contact Us — Aikyam Group | Bengaluru Real Estate Advisory';
  }, []);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please enter a contact phone number.';
    } else if (formData.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.service) nextErrors.service = 'Please select a service or development.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message =
        'Please share a brief description of your requirement (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 750);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      service: '',
      locationOrExtent: '',
      timeline: '',
      message: '',
    });
    setErrors({});
  };

  const inputBase =
    'w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border text-sm text-[#111111] placeholder:text-[#64615B]/70 focus:outline-none transition-colors';

  return (
    <div className="bg-[#FAF8F5] text-[#111111]">
      {/* HERO */}
      <section className="pt-32 pb-12 sm:pb-16 bg-grain">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C49E4E] mb-4"
          >
            <span className="w-6 h-[1.5px] bg-[#C49E4E]" />
            Contact Aikyam Group
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.0] tracking-tight max-w-4xl"
          >
            LET&apos;S DISCUSS YOUR NEXT <br />
            <span className="text-[#C49E4E]">REAL ESTATE PROJECT.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-[#64615B] max-w-2xl leading-relaxed"
          >
            Ready to find your property or need advice on land investment, legal
            resolution, or development? {companyInfo.enquiryPromise}
          </motion.p>
        </div>
      </section>

      {/* CONTACT INFO + ENQUIRY FORM */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info Panel */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl bg-[#111111] text-[#FAF8F5] p-8 space-y-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C49E4E]">
                    Bengaluru Office
                  </span>
                  <h2 className="font-display text-2xl font-bold mt-2">
                    {companyInfo.legalOfficeName}
                  </h2>
                  <p className="mt-2.5 text-sm text-white/70 leading-relaxed">
                    {companyInfo.addressLine}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-4">
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="flex items-center gap-3 text-sm font-semibold text-white hover:text-[#C49E4E] transition-colors"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#C49E4E]/15 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#C49E4E]" />
                    </span>
                    {companyInfo.email}
                  </a>

                  <a
                    href={`tel:${companyInfo.phoneTel}`}
                    className="flex items-center gap-3 text-sm font-semibold text-white hover:text-[#C49E4E] transition-colors"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#C49E4E]/15 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#C49E4E]" />
                    </span>
                    {companyInfo.phoneDisplay}
                  </a>

                  <div className="flex items-start gap-3 text-xs text-white/65 leading-relaxed">
                    <span className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#C49E4E]" />
                    </span>
                    <span className="pt-1">Raghuvanahalli, Subramanyapura, Bengaluru</span>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-[#EDE8E0] border border-[#DCD6CC] p-7 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#111111]">
                  How We Can Help
                </h3>
                <ul className="space-y-2 text-sm text-[#64615B]">
                  <li>• Land acquisition, aggregation &amp; due diligence</li>
                  <li>• Title disputes, BDA/KIADB &amp; revenue record fixes</li>
                  <li>• Plotted development &amp; RERA/CLU approvals</li>
                  <li>• HNI land banking &amp; project finance consulting</li>
                </ul>
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="lg:col-span-8">
              <div className="rounded-[2rem] bg-[#EDE8E0]/75 border border-[#DCD6CC] p-6 sm:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center max-w-lg mx-auto space-y-5"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#C49E4E] text-white flex items-center justify-center mx-auto shadow-lg">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h2 className="font-display text-3xl font-bold text-[#111111]">
                      Enquiry Received
                    </h2>
                    <p className="text-sm sm:text-base text-[#64615B] leading-relaxed">
                      Thank you,{' '}
                      <span className="font-semibold text-[#111111]">{formData.fullName}</span>.
                      Your enquiry regarding{' '}
                      <span className="font-semibold text-[#111111]">{formData.service}</span> has
                      been validated. For immediate assistance, you can also reach us
                      directly at{' '}
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className="text-[#C49E4E] font-semibold underline"
                      >
                        {companyInfo.email}
                      </a>{' '}
                      or{' '}
                      <a
                        href={`tel:${companyInfo.phoneTel}`}
                        className="text-[#C49E4E] font-semibold underline"
                      >
                        {companyInfo.phoneDisplay}
                      </a>
                      .
                    </p>
                    <div className="pt-2">
                      <Button onClick={resetForm} variant="dark">
                        Submit Another Enquiry
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="flex items-center justify-between border-b border-[#DCD6CC] pb-4">
                      <h2 className="font-display text-2xl font-bold text-[#111111]">
                        Real Estate Enquiry Form
                      </h2>
                      <span className="text-xs text-[#64615B]">* Required fields</span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className={`${inputBase} ${
                            errors.fullName
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-[#DCD6CC] focus:border-[#C49E4E]'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="organization"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2"
                        >
                          Company / Family Office
                        </label>
                        <input
                          id="organization"
                          name="organization"
                          type="text"
                          value={formData.organization}
                          onChange={handleChange}
                          placeholder="Optional"
                          className={`${inputBase} border-[#DCD6CC] focus:border-[#C49E4E]`}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@domain.com"
                          className={`${inputBase} ${
                            errors.email
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-[#DCD6CC] focus:border-[#C49E4E]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98XXX XXXXX"
                          className={`${inputBase} ${
                            errors.phone
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-[#DCD6CC] focus:border-[#C49E4E]'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="service"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2"
                        >
                          Area of Interest *
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className={`${inputBase} ${
                            errors.service
                              ? 'border-red-500 focus:border-red-600'
                              : 'border-[#DCD6CC] focus:border-[#C49E4E]'
                          }`}
                        >
                          <option value="">Select a service or project...</option>
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        {errors.service && (
                          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.service}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="locationOrExtent"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2"
                        >
                          Location / Land Extent
                        </label>
                        <input
                          id="locationOrExtent"
                          name="locationOrExtent"
                          type="text"
                          value={formData.locationOrExtent}
                          onChange={handleChange}
                          placeholder="e.g. Kanakapura Rd / 2 Acres"
                          className={`${inputBase} border-[#DCD6CC] focus:border-[#C49E4E]`}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="timeline"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2"
                      >
                        Preferred Timeline <span className="text-[#64615B] font-normal">(Optional)</span>
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className={`${inputBase} border-[#DCD6CC] focus:border-[#C49E4E]`}
                      >
                        <option value="">Select a timeline...</option>
                        {timelineOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2"
                      >
                        Requirement Details *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share details about your land parcel, investment goals, legal query, or plot enquiry..."
                        className={`${inputBase} resize-y ${
                          errors.message
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-[#DCD6CC] focus:border-[#C49E4E]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        size="lg"
                        variant="primary"
                        disabled={isSubmitting}
                        icon={Send}
                        className="w-full sm:w-auto"
                      >
                        {isSubmitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 sm:py-24 bg-[#EDE8E0]/60 border-t border-[#DCD6CC]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Common Questions"
            title="FREQUENTLY ASKED QUESTIONS."
            align="center"
            className="mb-12"
          />

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-[#FAF8F5] border border-[#DCD6CC] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#111111]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C49E4E] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm sm:text-base text-[#64615B] leading-relaxed border-t border-[#DCD6CC]/60 pt-4">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 sm:py-20 bg-[#111111] text-[#FAF8F5] text-center">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C49E4E] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Aikyam Group • Bengaluru
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            CRAFTING LAND, CREATING VALUE.
          </h2>
        </div>
      </section>
    </div>
  );
}
