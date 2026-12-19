import globeImg from '../assets/globe.jpg';
import heroImg from '../assets/hero.jpg';
import planeImg from '../assets/plane.jpg';
import portImg from '../assets/port.jpg';
import shipImg from '../assets/ship.jpg';
import trucksImg from '../assets/trucks.jpg';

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
    image: trucksImg,
    alt: 'Trucks carrying containers',
  },
  {
    id: 'warehousing-distribution',
    title: 'Warehousing & Distribution',
    icon: 'box',
  },
  {
    id: 'travels-tourism',
    title: 'Travels & Tourism',
    icon: 'plane',
    image: planeImg,
    alt: 'Passenger plane taking off',
  },
  {
    id: 'maintenance-facility',
    title: 'Maintenance & Facility Management',
    icon: 'gear',
  },
  {
    id: 'import-export',
    title: 'Import & Export',
    icon: 'ship',
    image: shipImg,
    alt: 'Container ship at sea',
  },
  {
    id: 'industrial-supplies',
    title: 'Industrial & Commercial Supplies',
    icon: 'factory',
    image: portImg,
    alt: 'Port cranes and containers',
  },
  {
    id: 'procurement',
    title: 'Procurement',
    icon: 'hand',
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
  values: ['Quality', 'Reliability', 'Excellence'],
  promise: 'Our promise is simple: Quality, Reliability and Excellence.',
  image: heroImg,
  imageAlt: 'Globe, cargo ship, plane and trucks at a port',
};

export const TEAM_MEMBERS = [
  { initials: 'RS', name: 'Mr. Rahul Sharma', role: 'Managing Director' },
  { initials: 'PM', name: 'Ms. Priya Mehta', role: 'Business Head' },
  { initials: 'AV', name: 'Mr. Amit Verma', role: 'Operations Head' },
  { initials: 'ND', name: 'Ms. Neha Deshpande', role: 'Strategy Head' },
];

export const CLIENTS = [
  'Client logo 1',
  'Client logo 2',
  'Client logo 3',
  'Client logo 4',
  'Client logo 5',
  'Client logo 6',
  'Client logo 7',
];

export const GALLERY_ITEMS = [
  { id: 'trucks', src: trucksImg, alt: 'Trucks on the dock' },
  { id: 'port', src: portImg, alt: 'Port cranes' },
  { id: 'plane', src: planeImg, alt: 'Plane in flight' },
  { id: 'ship', src: shipImg, alt: 'Container ship' },
  { id: 'globe', src: globeImg, alt: 'Global network' },
  { id: 'hero', src: heroImg, alt: 'Port with ship, plane and trucks' },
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
