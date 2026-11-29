import banner1 from '../assets/images/aikyam/service-banner-1.webp';
import banner2 from '../assets/images/aikyam/service-banner-2.webp';
import banner3 from '../assets/images/aikyam/service-banner-3.webp';
import banner4 from '../assets/images/aikyam/service-banner-4.webp';
import banner5 from '../assets/images/aikyam/service-banner-5.webp';
import banner6 from '../assets/images/aikyam/service-banner-6.webp';

export const services = [
  {
    id: '01',
    slug: 'land-legal-resolution',
    title: 'Land Legal Resolution',
    shortDesc:
      'Expert legal and mediation strategies to untangle complex property disputes, title chains, and revenue records.',
    fullDesc:
      'From broken title chains and historic grants to BDA/KIADB acquisition notifications, revenue entries, and survey & phodi mismatches, we restore clarity, compliance, and market readiness.',
    image: banner1,
    capabilities: ['Title Reconstruction', 'Acquisition Notifications', 'Survey & Phodi'],
    span: 'md:col-span-2',
  },
  {
    id: '02',
    slug: 'project-development',
    title: 'Project Development & Execution',
    shortDesc:
      'End-to-end development services from concept and statutory approvals to infrastructure and delivery.',
    fullDesc:
      'From feasibility studies, master planning, and RERA approvals to laying roads, utilities, and strategic sales, we manage the full lifecycle on time and to exacting standards.',
    image: banner2,
    capabilities: ['Master Planning', 'RERA & Approvals', 'Infrastructure'],
    span: 'md:col-span-1',
  },
  {
    id: '03',
    slug: 'land-procurement',
    title: 'Land Procurement & Aggregation',
    shortDesc:
      'Strategic acquisition and seamless aggregation of clear-title land parcels for developers and investors.',
    fullDesc:
      'We consolidate fragmented land parcels into contiguous, developable blocks—managing multi-owner coordination, fair market negotiation, rigorous due diligence, and registration.',
    image: banner3,
    capabilities: ['Parcel Aggregation', 'Due Diligence', 'Registration Support'],
    span: 'md:col-span-1',
  },
  {
    id: '04',
    slug: 'portfolio-management',
    title: 'Portfolio Management for HNIs',
    shortDesc:
      'Tailored land portfolio strategies for high-net-worth families to acquire, safeguard, and grow generational wealth.',
    fullDesc:
      'We handle intelligent land banking, continuous legal oversight, geographic diversification, periodic encroachment & boundary monitoring, and structured exit planning.',
    image: banner4,
    capabilities: ['Land Banking', 'Asset Monitoring', 'Structured Exits'],
    span: 'md:col-span-2',
  },
  {
    id: '05',
    slug: 'government-liaison',
    title: 'Government Liaison & Approvals',
    shortDesc:
      'Navigating regulatory frameworks for Change of Land Use (CLU), plan sanctions, RERA, and revenue records.',
    fullDesc:
      'We coordinate across municipal corporations, development authorities, survey departments, and revenue offices to secure clearances, khatha registrations, and RTC updates faster.',
    image: banner5,
    capabilities: ['CLU & Conversion', 'Plan Sanctions', 'Revenue Records'],
    span: 'md:col-span-1',
  },
  {
    id: '06',
    slug: 'project-finance-consulting',
    title: 'Project Finance Consulting',
    shortDesc:
      'Comprehensive financial consultancy structuring debt, construction finance, and private equity for real estate.',
    fullDesc:
      'Leveraging deep relationships with banks, NBFCs, and private funds, we structure construction finance, inventory funding, and joint development (JDA) capital stacks.',
    image: banner6,
    capabilities: ['Debt Syndication', 'Construction Finance', 'JDA & Equity'],
    span: 'md:col-span-2',
  },
];
