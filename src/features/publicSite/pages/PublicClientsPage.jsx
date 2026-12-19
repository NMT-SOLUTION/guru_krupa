import { useOutletContext } from 'react-router-dom';
import { ClientLogo, Icon } from '../../../shared/components/BrandIcons';
import Reveal from '../../../shared/components/Reveal';
import { usePageSeo } from '../../../shared/hooks/usePageSeo';
import PageBanner from '../components/PageBanner';
import TouchStrip from '../components/TouchStrip';

export default function PublicClientsPage() {
  const { data, openContact } = useOutletContext();
  const { clients, contact, settings } = data;

  usePageSeo({
    title: `Valued Clients | ${settings.fullName}`,
    description:
      'Trusted by leading Indian and global enterprises across manufacturing, retail, logistics, and e-commerce.',
  });

  return (
    <>
      <PageBanner
        eyebrow="Trusted Partnerships"
        title="Our Valued Clients"
        subtitle="Building enduring enterprise partnerships powered by timely execution and transparent communication."
        contact={contact}
        onOpenContact={openContact}
      />

      <section className="subpage-section">
        <div className="container">
          <div className="clients-detail-grid">
            {clients.map((client) => {
              const cardContent = (
                <>
                  <div className="client-detail-logo">
                    <ClientLogo
                      id={client.presetKey}
                      name={client.name}
                      logoUrl={client.logoUrl}
                    />
                  </div>
                  <h3>{client.name}</h3>
                </>
              );

              return (
                <Reveal key={client.id} className="client-detail-card">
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

          <div className="clients-cta-box">
            <div>
              <h2>Looking for a Dependable Multi-Sector Partner?</h2>
              <p>
                Connect with our commercial desk in {contact.location} for
                tailored logistics, procurement, or facility solutions.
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
