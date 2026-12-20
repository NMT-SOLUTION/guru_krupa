import { Link, useOutletContext } from 'react-router-dom';
import {
  HOME_FAQS,
  HOME_STATS,
  INDUSTRIES_SERVED,
  PROCESS_STEPS,
  TESTIMONIALS,
  WHY_CHOOSE_ITEMS,
} from '../../data/richContent';
import { Icon } from '../../shared/components/BrandIcons';
import FaqAccordion from '../../shared/components/FaqAccordion';
import FeatureGrid from '../../shared/components/FeatureGrid';
import ResponsiveImage from '../../shared/components/ResponsiveImage';
import Reveal from '../../shared/components/Reveal';
import SectionHeader from '../../shared/components/SectionHeader';
import StatsGrid from '../../shared/components/StatsGrid';
import { usePageSeo } from '../../shared/hooks/usePageSeo';
import AboutSection from './components/AboutSection';
import ClientsSection from './components/ClientsSection';
import GallerySection from './components/GallerySection';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import TeamSection from './components/TeamSection';
import TouchStrip from './components/TouchStrip';

export default function PublicHomePage() {
  const { data, openContact } = useOutletContext();

  usePageSeo({
    title: `${data.settings.fullName} | Logistics, Trading and Travels in Pune`,
    description:
      'Gurukrupa Global Trading, Pune: transportation and logistics, warehousing and distribution, travels and tourism, facility management, import and export, industrial supplies and procurement.',
  });

  return (
    <>
      {/* Original Approved PR #7 Core Showcase (with Screen-Size-Adaptive Images) */}
      <Hero settings={data.settings} onOpenContact={openContact} />
      <ServicesSection
        services={data.services}
        onSelectService={openContact}
      />
      <AboutSection about={data.about} />
      <TeamSection team={data.team} />
      <ClientsSection clients={data.clients} />
      <GallerySection gallery={data.gallery} />

      {/* Added Scrollable Responsive Grid Sections (Styled in Matching Navy & Gold System) */}
      <section className="gk-home-section gk-section-tinted">
        <div className="container">
          <SectionHeader
            eyebrow="Our Scale & Reliability"
            title="Delivering Measurable Impact Across India"
            subtitle="Fifteen years of multi-sector execution uniting dedicated fleets, high-bay warehouses, global trade gateways, and facility engineering."
            actionLabel="About Our Company"
            actionTo="/about"
          />
          <StatsGrid items={HOME_STATS} tone="light" />
        </div>
      </section>

      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="The Gurukrupa Advantage"
            title="Why Enterprises Choose Us"
            subtitle="Engineered for operational reliability, transparent commercial governance, and responsive human support."
            actionLabel="Explore All Services"
            actionTo="/services"
          />
          <FeatureGrid items={WHY_CHOOSE_ITEMS} columns={3} />
        </div>
      </section>

      <section className="gk-home-section gk-section-navy">
        <div className="container">
          <SectionHeader
            eyebrow="Sector Expertise"
            title="Industries We Power"
            subtitle="Specialized logistics, warehousing, trade, and facility capabilities calibrated for India’s fastest-moving sectors."
            actionLabel="View Case Studies"
            actionTo="/clients"
          />

          <div className="gk-industries-grid">
            {INDUSTRIES_SERVED.map((ind) => (
              <Reveal as="article" key={ind.title} className="gk-industry-card">
                <div className="gk-industry-img">
                  <ResponsiveImage mediaKey={ind.mediaKey} alt={ind.title} />
                  <span className="gk-industry-tag">{ind.tag}</span>
                </div>
                <div className="gk-industry-body">
                  <h3>{ind.title}</h3>
                  <p>{ind.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="Structured Execution"
            title="How We Deliver Every Order"
            subtitle="A transparent four-step workflow designed to eliminate delays, hidden costs, and communication gaps."
            actionLabel="Request a Quote"
            onActionClick={() => openContact()}
          />

          <div className="gk-process-grid">
            {PROCESS_STEPS.map((item) => (
              <Reveal as="article" key={item.step} className="gk-process-card">
                <div className="gk-process-step">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="gk-home-section gk-section-tinted">
        <div className="container">
          <SectionHeader
            eyebrow="Client Feedback"
            title="Trusted by Operations Leaders"
            subtitle="Direct perspectives from supply chain, distribution, and plant administration heads across India."
            actionLabel="All Clients & Case Studies"
            actionTo="/clients"
          />
          <div className="gk-testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <Reveal as="blockquote" key={t.author} className="gk-testimonial-card">
                <p>&ldquo;{t.quote}&rdquo;</p>
                <div className="gk-testimonial-author">
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="Quick Answers"
            title="Frequently Asked Questions"
            subtitle="Key details on geographies, bundled annual contracts, customs documentation, and SLA turnaround."
            actionLabel="Visit Contact Desk"
            actionTo="/contact"
          />
          <FaqAccordion items={HOME_FAQS} />

          <div className="gk-home-cta-banner">
            <div>
              <span className="gk-sec-eyebrow">Ready to Scale?</span>
              <h3>Need a Custom Multi-Service Proposal for Your Business?</h3>
              <p>
                Combine transportation, warehousing, corporate travel, facility
                upkeep, or procurement under one dedicated Pune account team.
              </p>
            </div>
            <div className="gk-home-cta-actions">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => openContact()}
              >
                Request Free Quote <Icon name="arrow" />
              </button>
              <Link to="/contact" className="btn btn-ghost">
                Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Original PR #7 Get in Touch Strip */}
      <TouchStrip contact={data.contact} onOpenContact={openContact} />
    </>
  );
}
