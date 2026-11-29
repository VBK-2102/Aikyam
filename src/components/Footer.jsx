import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { companyInfo } from '../data/aikyamInfo';
import aikyamLogo from '../assets/images/aikyam-logo.png';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-[#FAF8F5] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center" aria-label="Aikyam Group Home">
              <img
                src={aikyamLogo}
                alt="Aikyam Group"
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {companyInfo.description}
            </p>

            <div className="space-y-2.5 pt-1 text-sm text-white/80">
              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-2.5 hover:text-[#C49E4E] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C49E4E] shrink-0" />
                <span>{companyInfo.email}</span>
              </a>
              <a
                href={`tel:${companyInfo.phoneTel}`}
                className="flex items-center gap-2.5 hover:text-[#C49E4E] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C49E4E] shrink-0" />
                <span>{companyInfo.phoneDisplay}</span>
              </a>
              <p className="flex items-start gap-2.5 text-xs text-white/60 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#C49E4E] shrink-0 mt-0.5" />
                <span>
                  {companyInfo.legalOfficeName} — {companyInfo.addressLine}
                </span>
              </p>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white/50">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Blog & Insights', to: '/blog' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-white/75 hover:text-[#C49E4E] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white/50">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {[
                'Land Legal Resolution',
                'Project Development & Execution',
                'Land Procurement & Aggregation',
                'Portfolio Management for HNIs',
                'Government Liaison & Approvals',
                'Project Finance Consulting',
              ].map((srv) => (
                <li key={srv}>
                  <Link
                    to={`/contact?service=${encodeURIComponent(srv)}`}
                    className="hover:text-[#C49E4E] transition-colors"
                  >
                    {srv}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Developments & Land Focus */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white/50">
              Developments &amp; Focus
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                'Aikyam Emerald Grove',
                'Aikyam Royal Residence',
                'Curated Land Investments',
                'Residential Plots',
                'Commercial Parcels',
                'HNI Land Banking',
              ].map((cat) => (
                <Link
                  key={cat}
                  to={`/contact?service=${encodeURIComponent(cat)}`}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/75 hover:border-[#C49E4E] hover:text-white transition-colors"
                >
                  {cat}
                </Link>
              ))}
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C49E4E] hover:text-white transition-colors pt-2"
            >
              Discuss Your Mandate <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {CURRENT_YEAR} {companyInfo.name}. All rights reserved.</p>
          <p>Bengaluru, Karnataka • Real Estate Solutions</p>
        </div>
      </div>
    </footer>
  );
}
