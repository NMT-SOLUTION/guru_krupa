import { Link } from 'react-router-dom';
import { Icon } from '../../../shared/components/BrandIcons';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';

export default function Hero({ settings, onOpenContact }) {
  return (
    <section className="hero" id="home">
      <ResponsiveImage
        mediaKey="hero"
        customSrc={settings.heroImageUrl}
        alt=""
        className="hero-bg"
        pictureClassName="hero-picture"
        loading="eager"
        fetchPriority="high"
      />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container">
        <div className="hero-copy">
          <div className="eyebrow">{settings.heroEyebrow}</div>
          <h1>
            {settings.heroTitleLine1}
            <br />
            {settings.heroTitleLine2}
          </h1>
          <p>{settings.heroSubtitle}</p>
          <div className="hero-actions">
            <Link to="/services" className="btn btn-gold">
              Explore Services <Icon name="arrow" />
            </Link>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onOpenContact()}
            >
              Request a Quote <Icon name="arrow" />
            </button>
          </div>
          <div className="hero-trust-row">
            <span>
              <Icon name="check" /> Pan-India &amp; Global Corridors
            </span>
            <span>
              <Icon name="check" /> GPS-Monitored Fleet
            </span>
            <span>
              <Icon name="check" /> 100% GST &amp; SLA Compliant
            </span>
          </div>
        </div>
      </div>

      <svg
        className="hero-wave"
        viewBox="0 0 1440 86"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 44 C360 100, 1020 -10, 1440 50 L1440 86 L0 86 Z"
          fill="#ffffff"
        />
      </svg>
    </section>
  );
}
