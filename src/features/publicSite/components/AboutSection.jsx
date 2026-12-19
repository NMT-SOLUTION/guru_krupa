import { Link } from 'react-router-dom';
import { Icon } from '../../../shared/components/BrandIcons';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';
import Reveal from '../../../shared/components/Reveal';

export default function AboutSection({ about, onOpenContact }) {
  return (
    <section className="about gk-home-section gk-section-tinted" id="about">
      <div className="container">
        <div className="gk-about-split">
          <Reveal className="gk-about-visual">
            <ResponsiveImage
              mediaKey="about"
              customSrc={about.imageUrl}
              alt={about.imageAlt || 'Gurukrupa Global Trading operations'}
            />
            <div className="gk-about-badge">
              <strong>15+ Years</strong>
              <span>Trusted Multi-Sector Execution</span>
            </div>
          </Reveal>

          <Reveal className="gk-about-copy">
            <span className="gk-sec-eyebrow">{about.eyebrow}</span>
            <h2>
              {about.headingLine1}
              <br />
              {about.headingLine2}
            </h2>
            <p>{about.description}</p>
            <p>
              From our headquarters in Pune and strategic industrial corridors across
              Chakan, Pimpri-Chinchwad, Ranjangaon, and JNPT Mumbai, we unite physical
              infrastructure with proactive human coordination so every shipment,
              warehouse bay, facility audit, and procurement order runs on clockwork.
            </p>
            <blockquote className="about-promise-box">{about.promise}</blockquote>

            <div className="gk-about-highlights">
              <div>
                <strong>Single-Invoice Governance</strong>
                <span>Consolidated GST billing across services</span>
              </div>
              <div>
                <strong>Named Account Managers</strong>
                <span>Direct phone escalation without call queues</span>
              </div>
            </div>

            <div className="gk-about-actions">
              <Link to="/about" className="btn btn-gold">
                Read Full Company Story <Icon name="arrow" />
              </Link>
              <button
                type="button"
                className="btn btn-outline-navy"
                onClick={() => onOpenContact()}
              >
                Schedule a Call
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
