import { useOutletContext } from 'react-router-dom';
import { Icon } from '../../../shared/components/BrandIcons';
import Reveal from '../../../shared/components/Reveal';
import { usePageSeo } from '../../../shared/hooks/usePageSeo';
import { resolveServiceImage } from '../../../shared/utils/mediaPresets';
import PageBanner from '../components/PageBanner';
import TouchStrip from '../components/TouchStrip';

export default function PublicServicesPage() {
  const { data, openContact } = useOutletContext();
  const { services, contact, settings } = data;

  usePageSeo({
    title: `Our Services | ${settings.fullName}`,
    description:
      'Explore Gurukrupa Global Trading services: transportation & logistics, warehousing, travels & tourism, facility management, import & export, industrial supplies, and procurement.',
  });

  return (
    <>
      <PageBanner
        eyebrow="Multi-Sector Solutions"
        title="Our Services"
        subtitle="One company, multiple services — comprehensive solutions engineered for reliability and speed."
        contact={contact}
        onOpenContact={openContact}
      />

      <section className="subpage-section">
        <div className="container">
          <div className="services-catalog-grid">
            {services.map((service, idx) => (
              <Reveal
                as="article"
                key={service.id || service.slug}
                id={service.slug || String(service.id)}
                className="svc-detail-card"
              >
                <div className="svc-detail-img">
                  <img
                    src={resolveServiceImage(service, idx)}
                    alt={service.imageAlt || service.title}
                    loading="lazy"
                    style={
                      service.imagePosition
                        ? { objectPosition: service.imagePosition }
                        : undefined
                    }
                  />
                </div>
                <div className="svc-detail-body">
                  <div className="svc-detail-head">
                    <span className="svc-detail-ico">
                      <Icon name={service.icon} />
                    </span>
                    <h2>{service.title}</h2>
                  </div>
                  <p>
                    {service.description ||
                      'End-to-end corporate execution tailored to your operational timelines and commercial targets.'}
                  </p>
                  <button
                    type="button"
                    className="btn btn-gold btn-sm"
                    onClick={() => openContact(service.title)}
                  >
                    Enquire Now <Icon name="arrow" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TouchStrip contact={contact} onOpenContact={openContact} />
    </>
  );
}
