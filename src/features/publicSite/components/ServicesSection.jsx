import { Icon } from '../../../shared/components/BrandIcons';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';
import Reveal from '../../../shared/components/Reveal';
import { resolveServiceMediaKey } from '../../../shared/utils/mediaPresets';

export default function ServicesSection({ services, onSelectService }) {
  return (
    <section id="services">
      <div className="container">
        <Reveal className="title">
          <h2>Our Services</h2>
          <p>Comprehensive Solutions for Your Business Needs</p>
        </Reveal>

        <div className="services">
          {services.map((service, idx) => (
            <Reveal
              as="article"
              key={service.id || service.slug}
              className="svc"
              onClick={() => onSelectService(service.title)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelectService(service.title);
                }
              }}
              aria-label={`Enquire about ${service.title}`}
            >
              <div className="pic">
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
              </div>
              <div className="body">
                <div className="ico">
                  <Icon name={service.icon} />
                </div>
                <h3>{service.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
