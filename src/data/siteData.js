import galleryFleetImg from '../assets/gallery-fleet.jpg';
import galleryPortTerminalImg from '../assets/gallery-port-terminal.jpg';
import galleryTeamOpsImg from '../assets/gallery-team-ops.jpg';
import aboutVisualImg from '../assets/hero.jpg';
import serviceImportExportImg from '../assets/service-import-export.jpg';
import serviceIndustrialImg from '../assets/service-industrial.jpg';
import serviceMaintenanceImg from '../assets/service-maintenance.jpg';
import serviceProcurementImg from '../assets/service-procurement.jpg';
import serviceTransportImg from '../assets/service-transport.jpg';
import serviceTravelImg from '../assets/service-travel.jpg';
import serviceWarehouseImg from '../assets/service-warehouse.jpg';
import teamAmitImg from '../assets/team-amit.jpg';
import teamNehaImg from '../assets/team-neha.jpg';
import teamPriyaImg from '../assets/team-priya.jpg';
import teamRahulImg from '../assets/team-rahul.jpg';

export const COMPANY = {
  brandName: 'GURUKRUPA',
  brandSub: 'GLOBAL TRADING',
  fullName: 'Gurukrupa Global Trading',
  tagline: 'Connecting Markets... Creating Opportunities...',
  phone: '+91 78880 13431',
  phoneHref: 'tel:+917888013431',
  email: 'info@gurukrupaglobal.in',
  emailHref: 'mailto:info@gurukrupaglobal.in',
  location: 'Pune, Maharashtra',
  motto: 'Quality. Reliability. Excellence.',
  socialLinks: [
    { label: 'Facebook', href: '#', icon: 'fb' },
    { label: 'LinkedIn', href: '#', icon: 'in' },
    { label: 'YouTube', href: '#', icon: 'yt' },
  ],
};

export const SERVICES = [
  {
    id: 'transportation-logistics',
    title: 'Transportation & Logistics',
    icon: 'truck',
    image: serviceTransportImg,
    alt: 'Modern white cargo truck on a sunlit highway',
  },
  {
    id: 'warehousing-distribution',
    title: 'Warehousing & Distribution',
    icon: 'box',
    image: serviceWarehouseImg,
    alt: 'Modern logistics warehouse with pallet racking',
  },
  {
    id: 'travels-tourism',
    title: 'Travels & Tourism',
    icon: 'plane',
    image: serviceTravelImg,
    alt: 'Passenger airplane ascending in blue sky',
  },
  {
    id: 'maintenance-facility',
    title: 'Maintenance & Facility Management',
    icon: 'gear',
    image: serviceMaintenanceImg,
    imagePosition: 'center 20%',
    alt: 'Facility maintenance engineer wearing a yellow hard hat',
  },
  {
    id: 'import-export',
    title: 'Import & Export',
    icon: 'ship',
    image: serviceImportExportImg,
    alt: 'Cargo container ship sailing on open blue sea',
  },
  {
    id: 'industrial-supplies',
    title: 'Industrial & Commercial Supplies',
    icon: 'cube',
    image: serviceIndustrialImg,
    alt: 'Industrial distribution hall stocked with commercial supplies',
  },
  {
    id: 'procurement',
    title: 'Procurement',
    icon: 'hand',
    image: serviceProcurementImg,
    alt: 'Business executives shaking hands on a procurement deal',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services', hasDropdown: true },
  { id: 'team', label: 'Our Team', href: '#team' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'clients', label: 'Clients', href: '#clients' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT = {
  eyebrow: 'About Gurukrupa',
  headingLine1: 'Your Trusted Business',
  headingLine2: 'Solutions Partner',
  description:
    'Gurukrupa Global Trading is a Pune-based company offering transportation and logistics, warehousing and distribution, travels and tourism, maintenance and facility management, import, export and general trading, and industrial supplies.',
  promise: 'Our promise is simple — Quality, Reliability and Excellence.',
  image: aboutVisualImg,
  imageAlt: 'Global trade network with cargo ship, airplane, and trucks at port',
};

export const TEAM_MEMBERS = [
  {
    id: 'rahul-sharma',
    name: 'Mr. Rahul Sharma',
    role: 'Managing Director',
    photo: teamRahulImg,
  },
  {
    id: 'priya-mehta',
    name: 'Ms. Priya Mehta',
    role: 'Business Head',
    photo: teamPriyaImg,
  },
  {
    id: 'amit-verma',
    name: 'Mr. Amit Verma',
    role: 'Operations Head',
    photo: teamAmitImg,
  },
  {
    id: 'neha-deshpande',
    name: 'Ms. Neha Deshpande',
    role: 'Strategy Head',
    photo: teamNehaImg,
  },
];

export const CLIENTS = [
  { id: 'tata', name: 'Tata' },
  { id: 'reliance', name: 'Reliance Industries Limited' },
  { id: 'mahindra', name: 'Mahindra' },
  { id: 'godrej', name: 'Godrej' },
  { id: 'tesco', name: 'Tesco' },
  { id: 'amazon', name: 'Amazon' },
  { id: 'flipkart', name: 'Flipkart' },
];

export const GALLERY_ITEMS = [
  {
    id: 'fleet',
    src: galleryFleetImg,
    alt: 'Fleet of white freight trucks parked at logistics hub',
  },
  {
    id: 'warehouse',
    src: serviceWarehouseImg,
    alt: 'High-bay warehousing and pallet distribution aisle',
  },
  {
    id: 'aviation',
    src: serviceTravelImg,
    alt: 'Commercial aircraft in flight for travels and air cargo',
  },
  {
    id: 'maritime',
    src: serviceImportExportImg,
    alt: 'Container ship crossing international trade waters',
  },
  {
    id: 'operations-team',
    src: galleryTeamOpsImg,
    alt: 'Engineering and facility operations team reviewing plans',
  },
  {
    id: 'port-terminal',
    src: galleryPortTerminalImg,
    alt: 'Port container terminal and gantry crane operations',
  },
];

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Team', href: '#team' },
];

export const FOOTER_SERVICE_LINKS = [
  { label: 'Transportation & Logistics', href: '#services' },
  { label: 'Warehousing & Distribution', href: '#services' },
  { label: 'Travels & Tourism', href: '#services' },
  { label: 'And More...', href: '#services' },
];
