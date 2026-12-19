import { CLIENT_DETAILS_BY_KEY, TESTIMONIALS } from '../../../data/richContent';
import { ClientLogo } from '../../../shared/components/BrandIcons';
import Reveal from '../../../shared/components/Reveal';
import SectionHeader from '../../../shared/components/SectionHeader';

export default function ClientsSection({ clients }) {
  return (
    <section className="gk-home-section" id="clients">
      <div className="container">
        <SectionHeader
          eyebrow="Trusted Across India"
          title="Our Valued Clients"
          subtitle="Long-standing enterprise relationships built on dependable execution, transparent communication, and measurable cost efficiency."
          actionLabel="View Case Studies & Clients"
          actionTo="/clients"
        />

        <div className="gk-clients-grid">
          {clients.map((client) => {
            const extra = CLIENT_DETAILS_BY_KEY[client.presetKey] || {};
            const inner = (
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
                </div>
              </>
            );
            return (
              <Reveal className="gk-client-card" key={client.id || client.name}>
                {client.websiteUrl ? (
                  <a
                    href={client.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={client.name}
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </Reveal>
            );
          })}
        </div>

        <div className="gk-testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <Reveal as="blockquote" key={t.author} className="gk-testimonial-card">
              <p>&ldquo;{t.quote}&rdquo;</p>
              <footer>
                <strong>{t.author}</strong>
                <span>{t.role}</span>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
