import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  CONTRACT_PACKAGES,
  PROCESS_STEPS,
  SERVICE_DETAILS_BY_SLUG,
  SERVICES_FAQS,
} from '../../../data/richContent';
import { Icon } from '../../../shared/components/BrandIcons';
import FaqAccordion from '../../../shared/components/FaqAccordion';
import FeatureGrid from '../../../shared/components/FeatureGrid';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';
import Reveal from '../../../shared/components/Reveal';
import SectionHeader from '../../../shared/components/SectionHeader';
import { usePageSeo } from '../../../shared/hooks/usePageSeo';
import { resolveServiceMediaKey } from '../../../shared/utils/mediaPresets';
import PageBanner from '../components/PageBanner';
import TouchStrip from '../components/TouchStrip';

const SERVICE_CATEGORIES = [
  'All',
  'Logistics & Supply Chain',
  'Trade & Procurement',
  'Corporate & Travel',
];

export default function PublicServicesPage() {
  const { data, openContact } = useOutletContext();
  const { services, contact, settings } = data;
  const [selectedCategory, setSelectedCategory] = useState('All');

  usePageSeo({
    title: `Our Services | ${settings.fullName}`,
    description:
      'Explore Gurukrupa Global Trading services: transportation & logistics, warehousing, travels & tourism, facility management, import & export, industrial supplies, and procurement.',
  });

  const visibleServices = useMemo(() => {
    if (selectedCategory === 'All') return services;
    return services.filter((svc) => {
      const cat = SERVICE_DETAILS_BY_SLUG[svc.slug]?.category;
      return cat === selectedCategory;
    });
  }, [services, selectedCategory]);

  return (
    <>
      <PageBanner
        eyebrow="Multi-Sector Solutions"
        title="Our Services"
        subtitle="One company, seven specialized divisions — integrated logistics, warehousing, global trading, corporate travel, facility engineering, and industrial procurement."
        contact={contact}
        onOpenContact={openContact}
      />

      {/* 1. Interactive Filterable Service Catalog Grid */}
      <section className="subpage-section">
        <div className="container">
          <SectionHeader
            eyebrow="Comprehensive Capabilities"
            title="Explore Our Service Verticals"
            subtitle="Filter by operational domain or request an instant commercial proposal for any single or bundled service."
          />

          <div className="public-filter-bar public-filter-bar--center">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`public-filter-pill ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="services-catalog-grid">
            {visibleServices.map((service, idx) => {
              const detail = SERVICE_DETAILS_BY_SLUG[service.slug] || {};
              const fullDesc =
                service.description ||
                detail.overview ||
                'End-to-end corporate execution tailored to your operational timelines and commercial targets.';
              return (
                <Reveal
                  as="article"
                  key={service.id || service.slug}
                  id={service.slug || String(service.id)}
                  className="svc-detail-card"
                >
                  <div className="svc-detail-img">
                    <ResponsiveImage
                      mediaKey={resolveServiceMediaKey(service, idx)}
                      customSrc={service.imageUrl}
                      alt={service.imageAlt || service.title}
                      style={
                        service.imagePosition
                          ? { objectPosition: service.imagePosition }
                          : undefined
                      }
                    />
                    {detail.slaBadge && (
                      <span className="gk-svc-pill">{detail.slaBadge}</span>
                    )}
                  </div>
                  <div className="svc-detail-body">
                    {detail.category && (
                      <span className="gk-feature-eyebrow">{detail.category}</span>
                    )}
                    <div className="svc-detail-head">
                      <span className="svc-detail-ico">
                        <Icon name={service.icon} />
                      </span>
                      <h2>{service.title}</h2>
                    </div>
                    <p>{fullDesc}</p>
                    {detail.deliverables?.length > 0 && (
                      <ul className="gk-check-list">
                        {detail.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                    <div className="svc-detail-actions">
                      <button
                        type="button"
                        className="btn btn-gold btn-sm"
                        onClick={() => openContact(service.title)}
                      >
                        Request Quote <Icon name="arrow" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Turnkey Enterprise Contract Packages */}
      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="Flexible Commercial Models"
            title="Turnkey Enterprise Contract Packages"
            subtitle="Designed for manufacturing units, retail distributors, and corporate offices seeking predictable annual budgets."
          />
          <FeatureGrid
            items={CONTRACT_PACKAGES}
            columns={2}
            onCardAction={(pkg) => openContact(pkg.title)}
          />
        </div>
      </section>

      {/* 3. Service Execution Workflow */}
      <section className="gk-home-section gk-section-tinted">
        <div className="container">
          <SectionHeader
            eyebrow="Onboarding & SLA Delivery"
            title="From RFQ to Verified Delivery"
            subtitle="Every engagement follows a disciplined four-phase operational model with full visibility."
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

      {/* 4. Service FAQs */}
      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="Service Questions"
            title="Frequently Asked About Our Services"
            subtitle="Answers on spot bookings, specialized cargo handling, AMC onboarding, and export paperwork."
          />
          <FaqAccordion items={SERVICES_FAQS} />
        </div>
      </section>

      <TouchStrip contact={contact} onOpenContact={openContact} />
    </>
  );
}
