import { Icon } from '../../../shared/components/BrandIcons';
import ResponsiveImage from '../../../shared/components/ResponsiveImage';

export default function Hero({ settings, onOpenContact }) {
  return (
    <section className="hero" id="home">
      <ResponsiveImage
        mediaKey="hero"
        customSrc={settings.heroImageUrl}
        tabletMaxWidth={960}
        className="hero-bg"
        alt=""
        ariaHidden="true"
        loading="eager"
        fetchPriority="high"
      />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container">
        <div className="eyebrow">{settings.heroEyebrow}</div>
        <h1>
          {settings.heroTitleLine1}
          <br />
          <span>{settings.heroTitleLine2}</span>
        </h1>
        <p>{settings.heroSubtitle}</p>
        <div className="actions">
          <a href="#services" className="btn btn-gold">
            Explore Our Services <Icon name="arrow" />
          </a>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => onOpenContact()}
          >
            Contact Us <Icon name="arrow" />
          </button>
        </div>
      </div>

      <svg
        className="hero-wave"
        viewBox="0 0 1440 115"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroGoldRibbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f5b82e" />
            <stop offset="32%" stopColor="#f7c948" />
            <stop offset="52%" stopColor="#e9a514" stopOpacity="0.25" />
            <stop offset="68%" stopColor="#e9a514" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,48 C220,104 490,106 820,56 C1080,18 1280,16 1440,34 L1440,115 L0,115 Z"
          fill="url(#heroGoldRibbon)"
        />
        <path
          d="M0,74 C240,108 510,104 830,56 C1090,18 1285,17 1440,34 L1440,115 L0,115 Z"
          fill="#ffffff"
        />
      </svg>
    </section>
  );
}
