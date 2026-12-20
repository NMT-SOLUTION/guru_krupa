import { Icon } from './BrandIcons';
import Reveal from './Reveal';

export default function FeatureGrid({
  items = [],
  columns = 3,
  onCardAction,
}) {
  return (
    <div className={`gk-feature-grid gk-feature-grid--cols-${columns}`}>
      {items.map((item) => (
        <Reveal as="article" key={item.title} className="gk-feature-card">
          {(item.icon || item.badge) && (
            <div className="gk-feature-top">
              {item.icon && (
                <div className="gk-feature-ico">
                  <Icon name={item.icon} />
                </div>
              )}
              {item.badge && <span className="gk-badge-pill">{item.badge}</span>}
            </div>
          )}
          {item.eyebrow && (
            <span className="gk-feature-eyebrow">{item.eyebrow}</span>
          )}
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          {item.bullets?.length > 0 && (
            <ul className="gk-check-list">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
          {item.ctaLabel && onCardAction && (
            <button
              type="button"
              className="btn btn-gold btn-sm gk-feature-cta"
              onClick={() => onCardAction(item)}
            >
              {item.ctaLabel} <Icon name="arrow" />
            </button>
          )}
        </Reveal>
      ))}
    </div>
  );
}
