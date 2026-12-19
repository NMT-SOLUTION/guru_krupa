import { useOutletContext } from 'react-router-dom';
import {
  ABOUT_STATS,
  CERTIFICATIONS,
  CORE_VALUES,
  MILESTONES,
  REGIONAL_HUBS,
} from '../../../data/richContent';
import { Icon } from '../../../shared/components/BrandIcons';
import FeatureGrid from '../../../shared/components/FeatureGrid';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';
import Reveal from '../../../shared/components/Reveal';
import SectionHeader from '../../../shared/components/SectionHeader';
import StatsGrid from '../../../shared/components/StatsGrid';
import { usePageSeo } from '../../../shared/hooks/usePageSeo';
import PageBanner from '../components/PageBanner';
import TouchStrip from '../components/TouchStrip';

export default function PublicAboutPage() {
  const { data, openContact } = useOutletContext();
  const { about, contact, settings } = data;

  usePageSeo({
    title: `About Us | ${settings.fullName}`,
    description: about.description,
  });

  return (
    <>
      <PageBanner
        eyebrow={about.eyebrow}
        title="About Us"
        subtitle={`${about.headingLine1} ${about.headingLine2} — uniting multi-sector logistics, trading, travel, and facility excellence from Pune since 2011.`}
        contact={contact}
        onOpenContact={openContact}
      />

      {/* 1. Company Overview Split */}
      <section className="subpage-section">
        <div className="container">
          <div className="about-detail-grid">
            <Reveal className="about-detail-img">
              <ResponsiveImage
                mediaKey="about"
                customSrc={about.imageUrl}
                alt={about.imageAlt || settings.fullName}
              />
            </Reveal>

            <Reveal className="about-detail-copy">
              <span className="subpage-kicker">{about.eyebrow}</span>
              <h2>
                {about.headingLine1} {about.headingLine2}
              </h2>
              <p>{about.description}</p>
              <p>
                Built in the heart of Pune’s automotive and industrial ecosystem,
                Gurukrupa Global Trading bridges the operational gap between
                fragmented single-service vendors and true enterprise reliability.
                Instead of coordinating seven separate contractors for transport,
                storage, port clearance, industrial supplies, facility upkeep, and
                executive mobility, our clients work with one accountable team
                governed by measurable SLAs.
              </p>
              <blockquote className="about-promise-box">
                {about.promise}
              </blockquote>
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => openContact()}
              >
                Partner With Us <Icon name="arrow" />
              </button>
            </Reveal>
          </div>

          <div className="gk-spacer-lg">
            <StatsGrid items={ABOUT_STATS} tone="light" />
          </div>

          {/* 2. Mission & Vision */}
          <div className="mv-grid">
            <Reveal className="mv-card">
              <div className="mv-ico">
                <Icon name="shield" />
              </div>
              <h3>Our Mission</h3>
              <p>
                {about.mission ||
                  'To deliver seamless, reliable, and cost-effective multi-sector business solutions with unwavering commitment to operational safety, transparent pricing, and punctual execution across every client engagement.'}
              </p>
            </Reveal>

            <Reveal className="mv-card">
              <div className="mv-ico">
                <Icon name="ship" />
              </div>
              <h3>Our Vision</h3>
              <p>
                {about.vision ||
                  "To be India's most trusted integrated trading, logistics, and corporate services partner — connecting domestic manufacturing corridors with global markets through technology and human accountability."}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Core Values — 6-Card Grid */}
      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="What Guides Us"
            title="Our Six Core Values"
            subtitle="The non-negotiable standards that shape every dispatch, audit, sourcing negotiation, and client interaction."
          />
          <FeatureGrid items={CORE_VALUES} columns={3} />
        </div>
      </section>

      {/* 4. Company Journey & Milestones Grid */}
      <section className="gk-home-section gk-section-navy">
        <div className="container">
          <SectionHeader
            eyebrow="Growth Timeline"
            title="Our Journey from 2011 to 2026"
            subtitle="Steady, client-driven expansion across Western India’s industrial parks and international shipping gateways."
          />
          <div className="gk-timeline-grid">
            {MILESTONES.map((m) => (
              <Reveal as="article" key={m.year} className="gk-timeline-card">
                <span className="gk-timeline-year">{m.year}</span>
                <h3>{m.title}</h3>
                <p>{m.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Compliance, Governance & Regional Footprint */}
      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="Governance & Standards"
            title="Compliance, Safety & Security"
            subtitle="Audit-ready processes built for listed corporations, automotive OEMs, and international trading partners."
          />
          <FeatureGrid items={CERTIFICATIONS} columns={2} />

          <div className="gk-spacer-xl">
            <SectionHeader
              eyebrow="Geographic Reach"
              title="Strategic Hubs & Trade Corridors"
              subtitle="Positioned where manufacturing, warehousing, and international port gateways intersect."
            />
            <FeatureGrid items={REGIONAL_HUBS} columns={2} />
          </div>
        </div>
      </section>

      <TouchStrip contact={contact} onOpenContact={openContact} />
    </>
  );
}
