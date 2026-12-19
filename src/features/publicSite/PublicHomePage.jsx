import { Link, useOutletContext } from 'react-router-dom';
import {
  HOME_FAQS,
  HOME_STATS,
  INDUSTRIES_SERVED,
  PROCESS_STEPS,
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
      {/* 1. Art-Directed Responsive Hero */}
      <Hero settings={data.settings} onOpenContact={openContact} />

      {/* 2. Enterprise Impact Metrics Grid */}
      <section className="gk-stats-band">
        <div className="container">
          <StatsGrid items={HOME_STATS} tone="light" />
        </div>
      </section>

      {/* 3. Seven Integrated Services Grid */}
      <ServicesSection
        services={data.services}
        onSelectService={openContact}
      />

      {/* 4. About Company Split Grid */}
      <AboutSection about={data.about} onOpenContact={openContact} />

      {/* 5. Why Choose Gurukrupa — 6-Card Feature Grid */}
      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="The Gurukrupa Advantage"
            title="Why Enterprises Choose Us"
            subtitle="Engineered for operational reliability, transparent commercial governance, and responsive human support."
            actionLabel="Learn About Our Standards"
            actionTo="/about"
          />
          <FeatureGrid items={WHY_CHOOSE_ITEMS} columns={3} />
        </div>
      </section>

      {/* 6. Industries We Serve — 6-Card Responsive Visual Grid */}
      <section className="gk-home-section gk-section-navy">
        <div className="container">
          <SectionHeader
            eyebrow="Sector Expertise"
            title="Industries We Power"
            subtitle="Specialized logistics, storage, trade, and facility capabilities calibrated for India’s fastest-moving sectors."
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

      {/* 7. How We Work — 4-Step Execution Grid */}
      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="Structured Execution"
            title="How We Deliver Every Order"
            subtitle="A transparent four-step workflow designed to eliminate delays, hidden costs, and communication gaps."
            actionLabel="Start an Enquiry"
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

      {/* 8. Leadership Team Grid */}
      <TeamSection team={data.team} />

      {/* 9. Valued Clients & Enterprise Testimonials */}
      <ClientsSection clients={data.clients} />

      {/* 10. Operations Showcase Gallery */}
      <GallerySection gallery={data.gallery} />

      {/* 11. Frequently Asked Questions */}
      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="Quick Answers"
            title="Frequently Asked Questions"
            subtitle="Everything procurement teams, supply chain managers, and corporate travelers ask before onboarding."
            actionLabel="Contact Our Desk"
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
                Visit Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Get in Touch Strip */}
      <TouchStrip contact={data.contact} onOpenContact={openContact} />
    </>
  );
}
