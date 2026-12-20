import { useOutletContext } from 'react-router-dom';
import {
  CASE_STUDIES,
  CLIENT_DETAILS_BY_KEY,
  HOME_STATS,
  TESTIMONIALS,
} from '../../../data/richContent';
import { ClientLogo, Icon } from '../../../shared/components/BrandIcons';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';
import Reveal from '../../../shared/components/Reveal';
import SectionHeader from '../../../shared/components/SectionHeader';
import StatsGrid from '../../../shared/components/StatsGrid';
import { usePageSeo } from '../../../shared/hooks/usePageSeo';
import PageBanner from '../components/PageBanner';
import TouchStrip from '../components/TouchStrip';

export default function PublicClientsPage() {
  const { data, openContact } = useOutletContext();
  const { clients, contact, settings } = data;

  usePageSeo({
    title: `Valued Clients & Case Studies | ${settings.fullName}`,
    description:
      'Trusted by leading Indian and global enterprises across automotive, retail, manufacturing, logistics, and e-commerce. Explore our client case studies.',
  });

  return (
    <>
      <PageBanner
        eyebrow="Trusted Partnerships"
        title="Our Valued Clients"
        subtitle="Building multi-year enterprise partnerships powered by timely execution, transparent governance, and measurable supply chain impact."
        contact={contact}
        onOpenContact={openContact}
      />

      {/* 1. Trust Stats + Expanded Client Directory Grid */}
      <section className="subpage-section">
        <div className="container">
          <StatsGrid items={HOME_STATS} tone="light" />

          <div className="gk-spacer-xl">
            <SectionHeader
              eyebrow="Enterprise Portfolio"
              title="Brands That Trust Our Operations"
              subtitle="Serving automotive OEMs, national retail leaders, e-commerce networks, and industrial conglomerates."
            />

            <div className="gk-clients-grid">
              {clients.map((client) => {
                const extra = CLIENT_DETAILS_BY_KEY[client.presetKey] || {};
                const cardContent = (
                  <>
                    <div className="gk-client-logo">
                      <ClientLogo
                        id={client.presetKey}
                        name={client.name}
                        logoUrl={client.logoUrl}
                      />
                    </div>
                    <div className="gk-client-meta">
                      <strong>{client.name}</strong>
                      {extra.sector && <span>{extra.sector}</span>}
                      {extra.scope && <small>{extra.scope}</small>}
                    </div>
                  </>
                );

                return (
                  <Reveal key={client.id || client.name} className="gk-client-card">
                    {client.websiteUrl ? (
                      <a
                        href={client.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {cardContent}
                      </a>
                    ) : (
                      cardContent
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Detailed Enterprise Case Studies Grid */}
      <section className="gk-home-section">
        <div className="container">
          <SectionHeader
            eyebrow="Proven Outcomes"
            title="Featured Enterprise Case Studies"
            subtitle="Real-world challenges solved through dedicated fleets, disciplined warehousing, and turnkey industrial consolidation."
          />

          <div className="gk-cases-grid">
            {CASE_STUDIES.map((cs) => (
              <Reveal as="article" key={cs.title} className="gk-case-card">
                <div className="gk-case-img">
                  <ResponsiveImage mediaKey={cs.mediaKey} alt={cs.title} />
                </div>
                <div className="gk-case-body">
                  <span className="gk-feature-eyebrow">{cs.eyebrow}</span>
                  <h3>{cs.title}</h3>
                  <div className="gk-case-block">
                    <strong>Challenge:</strong>
                    <p>{cs.challenge}</p>
                  </div>
                  <div className="gk-case-block">
                    <strong>Solution:</strong>
                    <p>{cs.solution}</p>
                  </div>
                  <div className="gk-case-block">
                    <strong>Measurable Impact:</strong>
                    <ul className="gk-check-list">
                      {cs.impact.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Testimonials & Proposal CTA */}
      <section className="gk-home-section gk-section-tinted">
        <div className="container">
          <SectionHeader
            eyebrow="Client Feedback"
            title="What Operations Leaders Say"
            subtitle="Direct perspectives from supply chain, distribution, and plant administration heads."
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

          <div className="clients-cta-box">
            <div>
              <h2>Looking for a Dependable Multi-Sector Partner?</h2>
              <p>
                Connect with our commercial desk in {contact.location} for
                tailored logistics, procurement, or facility proposals.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => openContact()}
            >
              Request Corporate Proposal <Icon name="arrow" />
            </button>
          </div>
        </div>
      </section>

      <TouchStrip contact={contact} onOpenContact={openContact} />
    </>
  );
}
