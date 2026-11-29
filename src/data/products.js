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
    description:
      'BMRDA and RERA approved plotted development beside Edify School, Kaggalipura, Kanakapura Main Road, Bengaluru.',
    finishes: ['1200 sq ft+', 'BMRDA & RERA', 'Bank Loan Available'],
    image: emeraldImg,
  },
  {
    id: 'aikyam-royal-residence',
    name: 'Aikyam Royal Residence',
    category: 'Plotted Developments',
    description:
      'Uber-luxury villa plots in a 15-acre BDA & GBA approved gated community at Royal LakeFront Phase-3, JP Nagar 9th Phase, Bengaluru.',
    finishes: ['BDA Approved', '15-Acre Enclave', 'JP Nagar 9th Phase'],
    image: royalImg,
  },
  {
    id: 'curated-residential-plots',
    name: 'Curated Residential Plots',
    category: 'Curated Land',
    description:
      'Verified residential plots for individuals and families building long-term wealth in high-appreciation growth corridors.',
    finishes: ['Clean Title', 'Verified Boundaries', 'Appreciation Thesis'],
    image: heroImg,
  },
  {
    id: 'commercial-parcels',
    name: 'Commercial Parcels',
    category: 'Curated Land',
    description:
      'Filtered commercial land assets selected for clear return thesis, zoning compliance, and institutional-grade yield potential.',
    finishes: ['Yield Modeling', 'Clear Zoning', 'Legal Due Diligence'],
    image: aboutMainImg,
  },
  {
    id: 'hni-land-banking',
    name: 'Larger Land Parcels',
    category: 'Portfolio & Banking',
    description:
      'Estate-scale holdings and multi-decade land banking mandates curated for HNI and UHNI family offices.',
    finishes: ['Land Banking', 'Ongoing Monitoring', 'Structured Exits'],
    image: missionImg,
  },
  {
    id: 'aggregated-development-blocks',
    name: 'Aggregated Development Blocks',
    category: 'Portfolio & Banking',
    description:
      'Contiguous, clear-title land blocks consolidated for developers planning large-scale residential or mixed-use layouts.',
    finishes: ['Multi-Owner Sync', 'Title Cleared', 'Ready for Plan'],
    image: approachImg,
  },
];
