import { Icon } from './BrandIcons';
import Reveal from './Reveal';

export default function StatsGrid({ items = [], tone = 'light' }) {
  return (
    <div className={`gk-stats-grid gk-stats-grid--${tone}`}>
      {items.map((stat) => (
        <Reveal key={stat.label} className="gk-stat-card">
          <div className="gk-stat-head">
            {stat.icon && (
              <div className="gk-stat-ico">
                <Icon name={stat.icon} />
              </div>
            )}
            <div className="gk-stat-value">{stat.value}</div>
          </div>
          <div className="gk-stat-label">{stat.label}</div>
          {stat.note && <p className="gk-stat-note">{stat.note}</p>}
        </Reveal>
      ))}
    </div>
  );
}
