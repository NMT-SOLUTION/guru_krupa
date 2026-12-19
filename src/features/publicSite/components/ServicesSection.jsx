import { Link } from 'react-router-dom';
import { SERVICE_DETAILS_BY_SLUG } from '../../../data/richContent';
import { Icon } from '../../../shared/components/BrandIcons';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';
import Reveal from '../../../shared/components/Reveal';
import SectionHeader from '../../../shared/components/SectionHeader';
import { resolveServiceMediaKey } from '../../../shared/utils/mediaPresets';

export default function ServicesSection({ services, onSelectService }) {
  return (
    <section id="services" className="gk-home-section">
      <div className="container">
        <SectionHeader
          eyebrow="Seven Integrated Verticals"
          title="Our Services"
          subtitle="Comprehensive logistics, warehousing, travels, facility management, import-export, and procurement solutions engineered for enterprise scale."
          actionLabel="Explore Full Catalog"
          actionTo="/services"
        />

        <div className="gk-services-grid">
          {services.map((service, idx) => {
            const detail = SERVICE_DETAILS_BY_SLUG[service.slug];
            const summary =
              service.description ||
              detail?.overview ||
              'Reliable corporate execution tailored to your timelines and commercial targets.';
            return (
              <Reveal
                as="article"
                className="gk-svc-card"
                key={service.id || service.slug}
              >
                <div className="gk-svc-pic">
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
                  {detail?.slaBadge && (
                    <span className="gk-svc-pill">{detail.slaBadge}</span>
                  )}
                </div>
                <div className="gk-svc-body">
                  <div className="gk-svc-head">
                    <span className="gk-svc-ico">
                      <Icon name={service.icon} />
                    </span>
                    <h3>{service.title}</h3>
                  </div>
                  <p>{summary}</p>
                  <div className="gk-svc-footer">
                    <Link
                      to={`/services#${service.slug || service.id}`}
                      className="gk-link-arrow"
                    >
                      Learn More <Icon name="arrow" />
                    </Link>
                    <button
                      type="button"
                      className="btn btn-gold btn-sm"
                      onClick={() => onSelectService(service.title)}
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
