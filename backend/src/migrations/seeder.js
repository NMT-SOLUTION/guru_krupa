import { query } from '../config/database.js';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';
import { ROLES } from '../config/security.js';
import { encryptSensitive, hashPassword, sha256 } from '../helpers/crypto.js';
import { seedHeaderLogo } from './headerLogoSeeder.js';

const DEFAULT_SERVICES = [
  {
    slug: 'transportation-logistics',
    title: 'Transportation & Logistics',
    description:
      'Reliable domestic and inter-state fleet transport with full container load (FCL), part load, and GPS-monitored delivery across India.',
    icon: 'truck',
    image_url: '',
    image_alt: 'Modern white cargo truck on a sunlit highway',
    image_position: 'center center',
    sort_order: 1,
  },
  {
    slug: 'warehousing-distribution',
    title: 'Warehousing & Distribution',
    description:
      'Secure high-bay storage, inventory management, pallet racking, and timely last-mile regional distribution hubs.',
    icon: 'box',
    image_url: '',
    image_alt: 'Modern logistics warehouse with pallet racking',
    image_position: 'center center',
    sort_order: 2,
  },
  {
    slug: 'travels-tourism',
    title: 'Travels & Tourism',
    description:
      'Corporate travel desk, air ticketing, executive fleet rentals, and curated domestic & international tour packages.',
    icon: 'plane',
    image_url: '',
    image_alt: 'Passenger airplane ascending in blue sky',
    image_position: 'center center',
    sort_order: 3,
  },
  {
    slug: 'maintenance-facility',
    title: 'Maintenance & Facility Management',
    description:
      'Preventive engineering maintenance, HVAC, electrical upkeep, housekeeping, and integrated commercial facility operations.',
    icon: 'gear',
    image_url: '',
    image_alt: 'Facility maintenance engineer wearing a yellow hard hat',
    image_position: 'center 20%',
    sort_order: 4,
  },
  {
    slug: 'import-export',
    title: 'Import & Export',
    description:
      'End-to-end sea and air freight forwarding, customs documentation, general trading, and cross-border supply coordination.',
    icon: 'ship',
    image_url: '',
    image_alt: 'Cargo container ship sailing on open blue sea',
    image_position: 'center center',
    sort_order: 5,
  },
  {
    slug: 'industrial-supplies',
    title: 'Industrial & Commercial Supplies',
    description:
      'Bulk supply of certified industrial consumables, packaging materials, safety equipment, and commercial hardware.',
    icon: 'cube',
    image_url: '',
    image_alt: 'Industrial distribution hall stocked with commercial supplies',
    image_position: 'center center',
    sort_order: 6,
  },
  {
    slug: 'procurement',
    title: 'Procurement',
    description:
      'Strategic vendor sourcing, competitive rate negotiation, quality audits, and turnkey enterprise procurement.',
    icon: 'hand',
    image_url: '',
    image_alt: 'Business executives shaking hands on a procurement deal',
    image_position: 'center center',
    sort_order: 7,
  },
];

const DEFAULT_TEAM = [
  {
    name: 'Mr. Rahul Sharma',
    role: 'Managing Director',
    qualification: 'MBA Operations & Supply Chain',
    bio: 'Leading Gurukrupa Global Trading with 15+ years of expertise across logistics, maritime trade, and enterprise supply chains.',
    photo_url: '',
    sort_order: 1,
  },
  {
    name: 'Ms. Priya Mehta',
    role: 'Business Head',
    qualification: 'PGDM International Business',
    bio: 'Overseeing commercial growth, client partnerships, and multi-vertical service delivery across Maharashtra and pan-India.',
    photo_url: '',
    sort_order: 2,
  },
  {
    name: 'Mr. Amit Verma',
    role: 'Operations Head',
    qualification: 'B.E. Mechanical & Logistics Management',
    bio: 'Directing fleet operations, warehousing networks, and facility management excellence with SLA-driven execution.',
    photo_url: '',
    sort_order: 3,
  },
  {
    name: 'Ms. Neha Deshpande',
    role: 'Strategy Head',
    qualification: 'MBA Strategy & Procurement',
    bio: 'Driving global vendor procurement, corporate travel partnerships, and continuous service quality initiatives.',
    photo_url: '',
    sort_order: 4,
  },
];

const DEFAULT_CLIENTS = [
  { name: 'Tata', preset_key: 'tata', sort_order: 1 },
  { name: 'Reliance Industries Limited', preset_key: 'reliance', sort_order: 2 },
  { name: 'Mahindra', preset_key: 'mahindra', sort_order: 3 },
  { name: 'Godrej', preset_key: 'godrej', sort_order: 4 },
  { name: 'Tesco', preset_key: 'tesco', sort_order: 5 },
  { name: 'Amazon', preset_key: 'amazon', sort_order: 6 },
  { name: 'Flipkart', preset_key: 'flipkart', sort_order: 7 },
];

const DEFAULT_GALLERY = [
  {
    title: 'Logistics Fleet',
    alt_text: 'Fleet of white freight trucks parked at logistics hub',
    category: 'Transport',
    image_url: 'preset:fleet',
    sort_order: 1,
  },
  {
    title: 'High-Bay Warehouse',
    alt_text: 'High-bay warehousing and pallet distribution aisle',
    category: 'Warehousing',
    image_url: 'preset:warehouse',
    sort_order: 2,
  },
  {
    title: 'Aviation & Travels',
    alt_text: 'Commercial aircraft in flight for travels and air cargo',
    category: 'Travels',
    image_url: 'preset:aviation',
    sort_order: 3,
  },
  {
    title: 'Maritime Freight',
    alt_text: 'Container ship crossing international trade waters',
    category: 'Import & Export',
    image_url: 'preset:maritime',
    sort_order: 4,
  },
  {
    title: 'Operations Team',
    alt_text: 'Engineering and facility operations team reviewing plans',
    category: 'Facility',
    image_url: 'preset:operations-team',
    sort_order: 5,
  },
  {
    title: 'Port Container Terminal',
    alt_text: 'Port container terminal and gantry crane operations',
    category: 'Cargo',
    image_url: 'preset:port-terminal',
    sort_order: 6,
  },
];

export async function seedDatabase() {
  // 1. Seed initial Super Admin (idempotent)
  const existingAdmin = await query('SELECT id FROM users WHERE email = $1', [
    env.SEED_ADMIN_EMAIL.toLowerCase(),
  ]);
  if (existingAdmin.rows.length === 0) {
    const hash = await hashPassword(env.SEED_ADMIN_PASSWORD);
    await query(
      `INSERT INTO users (full_name, email, password_hash, role, is_active)
       VALUES ($1, $2, $3, $4, TRUE)`,
      [
        env.SEED_ADMIN_NAME,
        env.SEED_ADMIN_EMAIL.toLowerCase(),
        hash,
        ROLES.SUPER_ADMIN,
      ]
    );
    logger.info('Seeded default super_admin account', {
      email: env.SEED_ADMIN_EMAIL.toLowerCase(),
    });
  }

  // 2. Site Settings
  await query(
    `INSERT INTO site_settings (
      id, brand_name, brand_sub, full_name, tagline, motto, logo_url,
      hero_eyebrow, hero_title_line1, hero_title_line2, hero_subtitle, hero_image_url
    ) VALUES (
      1, 'GURUKRUPA', 'GLOBAL TRADING', 'Gurukrupa Global Trading',
      'Connecting Markets... Creating Opportunities...',
      'Quality. Reliability. Excellence.', '',
      'Logistics • Trading • Travels',
      'Connecting Markets.',
      'Creating Opportunities.',
      'One company, multiple services. Unlimited opportunities.',
      ''
    ) ON CONFLICT (id) DO NOTHING`
  );

  // 2b. Seed official header logo PNG into uploads & site_settings.logo_url
  await seedHeaderLogo({ force: false });

  // 3. About Content
  await query(
    `INSERT INTO about_content (
      id, eyebrow, heading_line1, heading_line2, description, mission, vision, promise, image_url, image_alt
    ) VALUES (
      1, 'About Gurukrupa', 'Your Trusted Business', 'Solutions Partner',
      'Gurukrupa Global Trading is a Pune-based company offering transportation and logistics, warehousing and distribution, travels and tourism, maintenance and facility management, import, export and general trading, and industrial supplies.',
      'To deliver seamless, reliable, and cost-effective multi-sector business solutions with unwavering commitment to quality.',
      'To be India''s most trusted integrated trading, logistics, and corporate services partner connecting global markets.',
      'Our promise is simple — Quality, Reliability and Excellence.',
      '',
      'Global trade network with cargo ship, airplane, and trucks at port'
    ) ON CONFLICT (id) DO NOTHING`
  );

  // 4. Contact Info
  const defaultSocials = JSON.stringify([
    { label: 'Facebook', href: '#', icon: 'fb' },
    { label: 'LinkedIn', href: '#', icon: 'in' },
    { label: 'YouTube', href: '#', icon: 'yt' },
  ]);
  await query(
    `INSERT INTO contact_info (id, phone, email, location, address, map_embed_url, social_links)
     VALUES (
       1, '+91 78880 13431', 'info@gurukrupaglobal.in', 'Pune, Maharashtra',
       'Pune, Maharashtra, India',
       'https://maps.google.com/?q=Pune,Maharashtra',
       $1::jsonb
     ) ON CONFLICT (id) DO NOTHING`,
    [defaultSocials]
  );

  // 5. Services
  const svcCount = await query('SELECT COUNT(*)::int AS count FROM services');
  if (svcCount.rows[0].count === 0) {
    for (const s of DEFAULT_SERVICES) {
      await query(
        `INSERT INTO services (slug, title, description, icon, image_url, image_alt, image_position, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          s.slug,
          s.title,
          s.description,
          s.icon,
          s.image_url,
          s.image_alt,
          s.image_position,
          s.sort_order,
        ]
      );
    }
  }

  // 6. Team
  const teamCount = await query('SELECT COUNT(*)::int AS count FROM team_members');
  if (teamCount.rows[0].count === 0) {
    for (const t of DEFAULT_TEAM) {
      await query(
        `INSERT INTO team_members (name, role, qualification, bio, photo_url, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [t.name, t.role, t.qualification, t.bio, t.photo_url, t.sort_order]
      );
    }
  }

  // 7. Valued Clients
  const clientCount = await query('SELECT COUNT(*)::int AS count FROM valued_clients');
  if (clientCount.rows[0].count === 0) {
    for (const c of DEFAULT_CLIENTS) {
      await query(
        `INSERT INTO valued_clients (name, preset_key, sort_order)
         VALUES ($1, $2, $3)`,
        [c.name, c.preset_key, c.sort_order]
      );
    }
  }

  // 8. Gallery
  const galCount = await query('SELECT COUNT(*)::int AS count FROM gallery_items');
  if (galCount.rows[0].count === 0) {
    for (const g of DEFAULT_GALLERY) {
      await query(
        `INSERT INTO gallery_items (title, alt_text, category, image_url, sort_order)
         VALUES ($1, $2, $3, $4, $5)`,
        [g.title, g.alt_text, g.category, g.image_url, g.sort_order]
      );
    }
  }

  // 9. Sample initial enquiries so Dashboard looks alive immediately
  const enqCount = await query('SELECT COUNT(*)::int AS count FROM enquiries');
  if (enqCount.rows[0].count === 0) {
    const samples = [
      {
        name: 'Sahyadri Auto Components Pvt. Ltd.',
        phone: '+91 98220 44101',
        email: 'logistics@sahyadriauto.in',
        service: 'Transportation & Logistics',
        message: 'Require weekly FCL container transport from Chakan MIDC Pune to JNPT port.',
        status: 'new',
      },
      {
        name: 'Deccan Precision Industries',
        phone: '+91 97650 88214',
        email: 'procurement@deccanprecision.in',
        service: 'Warehousing & Distribution',
        message: 'Looking for 8,000 sq. ft. palletized warehousing near Pimpri-Chinchwad.',
        status: 'in_progress',
      },
      {
        name: 'Apex Corporate Travels',
        phone: '+91 98901 23456',
        email: 'desk@apextravel.in',
        service: 'Travels & Tourism',
        message: 'Annual corporate travel and airport fleet contract inquiry for 45 executives.',
        status: 'replied',
      },
    ];
    for (const s of samples) {
      await query(
        `INSERT INTO enquiries (
          full_name, phone_encrypted, phone_hash, email_encrypted, email_hash,
          service_name, message_encrypted, status, consent_given
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, TRUE)`,
        [
          s.name,
          encryptSensitive(s.phone),
          sha256(s.phone.replace(/\s+/g, '')),
          encryptSensitive(s.email),
          sha256(s.email.toLowerCase()),
          s.service,
          encryptSensitive(s.message),
          s.status,
        ]
      );
    }
  }
}
