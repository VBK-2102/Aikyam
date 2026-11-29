import emeraldImg from '../assets/images/aikyam/emerald.webp';
import royalImg from '../assets/images/aikyam/royal.webp';
import heroImg from '../assets/images/aikyam/hero.webp';
import aboutMainImg from '../assets/images/aikyam/about-main.webp';
import missionImg from '../assets/images/aikyam/mission.webp';
import approachImg from '../assets/images/aikyam/approach.webp';

export const products = [
  {
    id: 'aikyam-emerald-grove',
    name: 'Aikyam Emerald Grove',
    category: 'Plotted Developments',
    location: 'Adjacent to Edify School, Kaggalipura, Kanakapura Main Rd., Bengaluru-560082',
    tagline: 'Crafted for the elite',
    description:
      'BMRDA and RERA approved plotted development beside Edify School, Kaggalipura, Kanakapura Main Road, Bengaluru.',
    overview:
      'A prestigious plotted development where your dream home comes to life—combining beautifully designed landscapes, world-class infrastructure, strong groundwater table, and high investment potential.',
    finishes: ['1200 sq ft+', 'BMRDA Approved', 'RERA Approved', 'Bank Loan Available'],
    amenities: [
      'Grand entrance arch with 24/7 security & CCTV',
      'Concrete roads (12m artery & 9m cross roads)',
      'Underground water supply, sewage & electrical cabling',
      'Sewage Treatment Plant (STP) & overhead tank',
      'Parks with landscaped trees, shrubs & pathways',
    ],
    landmarks: ['Art of Living', 'NICE Corridor', 'Metro Station', 'Electronics City'],
    image: emeraldImg,
  },
  {
    id: 'aikyam-royal-residence',
    name: 'Aikyam Royal Residence',
    category: 'Plotted Developments',
    location: 'Royal LakeFront Phase-3, JP Nagar 9th Phase, Raghavanapalya, Bengaluru-560108',
    tagline: '15-acre gated villa plot enclave',
    description:
      'Uber-luxury villa plots in a 15-acre BDA & GBA approved gated community at Royal LakeFront Phase-3, JP Nagar 9th Phase, Bengaluru.',
    overview:
      'An expansive sanctuary evoking the charm of old Bangalore—canopies of rain trees, jasmine and bougainvillea gardens, and spacious villa plots ready for bespoke architectural living.',
    finishes: ['BDA Approved', 'GBA Approved', 'Bank Approved', '15-Acre Enclave'],
    amenities: [
      'Concrete roads and precast kerbs',
      'Underground sewage lines & water supply',
      'Dedicated power connection to each plot',
      'Vastu tree per plot & landscaped parks',
      '24/7 gated security & street lighting',
    ],
    landmarks: [
      'IIM Bangalore',
      'Apollo & Fortis Hospital',
      'Kalyani Magnum Tech Park',
      'Delhi Public School',
    ],
    image: royalImg,
  },
  {
    id: 'curated-residential-plots',
    name: 'Curated Residential Plots',
    category: 'Curated Land',
    location: 'High-Growth Corridors across Bengaluru',
    tagline: 'Filtered, verified & portfolio-grade',
    description:
      'Verified residential plots for individuals and families building long-term wealth in high-appreciation growth corridors.',
    overview:
      'Every parcel is screened like an asset manager evaluates a portfolio addition—backed by 30-year title verification, physical boundary checks, and post-purchase land record monitoring.',
    finishes: ['Clean Title', 'Verified Boundaries', 'Appreciation Thesis'],
    amenities: [
      '30-year title chain & Encumbrance Certificate check',
      'On-ground survey & boundary verification',
      'Infrastructure & demand trajectory modeling',
      'Post-purchase land record & boundary vigilance',
    ],
    landmarks: ['Metro Expansion Zones', 'NICE Road Belt', 'South & East Bengaluru'],
    image: heroImg,
  },
  {
    id: 'commercial-parcels',
    name: 'Commercial Parcels',
    category: 'Curated Land',
    location: 'Strategic Commercial Zones, Bengaluru',
    tagline: 'Income-generating land assets',
    description:
      'Filtered commercial land assets selected for clear return thesis, zoning compliance, and institutional-grade yield potential.',
    overview:
      'Designed for investors seeking income-generating or lease-ready commercial land with verified zoning, road-width compliance, and transparent yield modeling.',
    finishes: ['Yield Modeling', 'Clear Zoning', 'Legal Due Diligence'],
    amenities: [
      'Commercial zoning & FSI/FAR assessment',
      'Realistic yield & capital appreciation modeling',
      'Complete legal & encumbrance scrutiny',
      'End-to-end registration & documentation support',
    ],
    landmarks: ['Tech Corridors', 'Arterial Highways', 'Commercial Hubs'],
    image: aboutMainImg,
  },
  {
    id: 'hni-land-banking',
    name: 'Larger Land Parcels',
    category: 'Portfolio & Banking',
    location: 'Peri-Urban & Estate Growth Zones, Karnataka',
    tagline: 'Multi-decade HNI & UHNI holdings',
    description:
      'Estate-scale holdings and multi-decade land banking mandates curated for HNI and UHNI family offices.',
    overview:
      'Tailored land acquisition and banking strategies aligned with generational wealth preservation—combining geographic diversification, legal oversight, and structured exit planning.',
    finishes: ['Land Banking', 'Ongoing Monitoring', 'Structured Exits'],
    amenities: [
      'Custom acquisition aligned with wealth goals',
      'Continuous legal & compliance audits',
      'Periodic site inspections & encroachment checks',
      'Market-timed liquidation & exit execution',
    ],
    landmarks: ['Industrial Corridors', 'Airport Belt', 'Peri-Urban Bengaluru'],
    image: missionImg,
  },
  {
    id: 'aggregated-development-blocks',
    name: 'Aggregated Development Blocks',
    category: 'Portfolio & Banking',
    location: 'Developer Mandates across Bengaluru',
    tagline: 'Contiguous, clear-title land assembly',
    description:
      'Contiguous, clear-title land blocks consolidated for developers planning large-scale residential or mixed-use layouts.',
    overview:
      'We consolidate fragmented parcels into unified, developable blocks—handling multi-owner coordination, fair market negotiation, CLU conversion, and registration.',
    finishes: ['Multi-Owner Sync', 'Title Cleared', 'Ready for Plan'],
    amenities: [
      'Multi-owner coordination & boundary alignment',
      'Transparent, trust-based price negotiation',
      'CLU & revenue record regularization',
      'MoU to Sale Deed documentation & registration',
    ],
    landmarks: ['Residential Layouts', 'Mixed-Use Zones', 'Township Corridors'],
    image: approachImg,
  },
];
