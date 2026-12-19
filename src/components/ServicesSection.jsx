import { SERVICES } from '../data/siteData';
import { Icon } from './Icons';
import Reveal from './Reveal';

export default function ServicesSection() {
  return (
    <section id="services">
      <div className="container">
        <Reveal className="title">
          <h2>Our Services</h2>
          <p>Comprehensive Solutions for Your Business Needs</p>
        </Reveal>

        <div className="services">
          {SERVICES.map((service) => (
            <Reveal as="article" key={service.id} className="svc">
              <div className="pic">
                {service.image ? (
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                  />
                ) : (
                  <Icon name={service.icon} />
                )}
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
